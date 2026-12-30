import "./PhotoManager.css";
import axios from "axios";
import { useState } from "react";
import { API_URL } from "../../config";
import { serverMessage, thumbUrl, imageUrl } from "../../api";
import FormResult from "../form-result/FormResult";
import { authOptions } from "./auth";
import FocusEditor from "./FocusEditor";
import { useFocus, focusKey } from "../smart-image/focus";

// photos go up a few at a time, so a big batch never times out and the count can show progress
const BATCH = 5;

// The Photos window for one listing: add photos (pick them or drag them in), put them in order,
// pick the cover (the photo on the listing's card), and remove photos.
// path is the list's address on the server (like /api/listings). onChange gives the page the updated listing.
const PhotoManager = (props) => {
    const [listing, setListing] = useState(props.item);
    const [uploading, setUploading] = useState(false);
    const [dragging, setDragging] = useState(false);
    const [message, setMessage] = useState({ type: "", text: "" });
    // the photo that is asking "remove it?"
    const [confirmPhoto, setConfirmPhoto] = useState("");
    // the photo whose focus box is being set (the part that always stays in view)
    const [focusing, setFocusing] = useState("");
    // the photo being dragged to a new spot
    const [dragPhoto, setDragPhoto] = useState("");
    const { boxes } = useFocus();
    const hasFocus = (photo) => Boolean(boxes[focusKey(photo)]);

    const options = authOptions(props.token);
    const itemPath = API_URL + props.path + "/" + listing._id;
    const photos = listing.photos || [];

    const update = (saved) => {
        setListing(saved);
        props.onChange(saved);
    };

    const uploadFiles = async (fileList) => {
        const files = Array.from(fileList).filter((file) => file.type.startsWith("image/"));
        if (files.length == 0) {
            setMessage({ type: "error", text: "Those weren't photos. Pick JPG or PNG files." });
            return;
        }

        setUploading(true);
        let done = 0;

        for (let i = 0; i < files.length; i += BATCH) {
            setMessage({ type: "pending", text: "Uploading " + (done + 1) + "–" + Math.min(done + BATCH, files.length) + " of " + files.length + "... keep this window open." });

            const formData = new FormData();
            files.slice(i, i + BATCH).forEach((file) => {
                formData.append("photos", file);
            });

            try {
                const response = await axios.post(itemPath + "/photos", formData, options);
                update(response.data);
                done = Math.min(done + BATCH, files.length);
            } catch (error) {
                setMessage({ type: "error", text: serverMessage(error, "The upload stopped after " + done + " of " + files.length + " photos. Check your connection and add the rest again.") });
                setUploading(false);
                return;
            }
        }

        setMessage({ type: "success", text: "Added " + files.length + (files.length == 1 ? " photo." : " photos.") });
        setUploading(false);
    };

    const pickFiles = (e) => {
        uploadFiles(e.target.files);
        e.target.value = "";
    };

    const dropFiles = (e) => {
        e.preventDefault();
        setDragging(false);
        if (!uploading && e.dataTransfer.files.length > 0) {
            uploadFiles(e.dataTransfer.files);
        }
    };

    // saves a new order and/or cover. It shows right away and saves in the background.
    const arrange = async (order, cover) => {
        const before = listing;
        setListing({ ...listing, photos: order, cover: cover });
        try {
            const response = await axios.put(itemPath + "/arrange", { photos: order, cover: cover }, options);
            update(response.data);
            setMessage({ type: "", text: "" });
        } catch (error) {
            setListing(before);
            setMessage({ type: "error", text: serverMessage(error, "Sorry, that didn’t save. Please try again.") });
        }
    };

    const move = (photo, step) => {
        const index = photos.indexOf(photo);
        const target = index + step;
        if (target < 0 || target >= photos.length) {
            return;
        }
        const order = [...photos];
        order.splice(index, 1);
        order.splice(target, 0, photo);
        arrange(order, listing.cover || "");
    };

    const dropOnPhoto = (photo) => {
        if (!dragPhoto || dragPhoto == photo) {
            setDragPhoto("");
            return;
        }
        const order = photos.filter((item) => item != dragPhoto);
        order.splice(order.indexOf(photo), 0, dragPhoto);
        setDragPhoto("");
        arrange(order, listing.cover || "");
    };

    const removePhoto = async (photo) => {
        try {
            const response = await axios.delete(itemPath + "/photos/" + encodeURIComponent(photo), options);
            update(response.data);
            setMessage({ type: "success", text: "Removed the photo." });
        } catch (error) {
            setMessage({ type: "error", text: serverMessage(error, "Sorry, the photo could not be removed. Please try again.") });
        }
        setConfirmPhoto("");
    };

    // if the small copy of a photo is missing, show the full size one instead
    const showFullPhoto = (e, photo) => {
        e.target.onerror = null;
        e.target.src = imageUrl(photo);
    };

    if (focusing) {
        return (
            <div className="photo-manager">
                <p className="pm-preview-hint">Drag a box over the part that must always show. Cards and the listing page crop photos into different shapes, and this keeps that part in every one.</p>
                <FocusEditor
                    src={imageUrl(focusing)}
                    label="this photo"
                    token={props.token}
                    onDone={(text) => {
                        setFocusing("");
                        setMessage({ type: "success", text: text });
                    }}
                    onCancel={() => setFocusing("")} />
            </div>
        );
    }

    return (
        <div className="photo-manager">
            <label
                className={"photo-drop" + (dragging ? " dragging" : "") + (uploading ? " busy" : "")}
                onDragOver={(e) => {
                    e.preventDefault();
                    if (!dragPhoto) setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={dropFiles}>
                <span className="photo-drop-icon">&#10022;</span>
                <strong>{uploading ? "Uploading..." : "Drag photos here, or click to choose them"}</strong>
                <span>You can add as many as you want at once. New photos go at the end.</span>
                <input type="file" accept=".jpg,.jpeg,.png,.gif,.webp,.avif" multiple disabled={uploading} onChange={pickFiles} />
            </label>

            <FormResult type={message.type} text={message.text} />

            {photos.length == 0 && <p className="admin-group-empty">No photos yet. Until it has one, the listing shows the Threatt Rentals placeholder picture.</p>}
            {photos.length > 0 && <p className="pm-hint">The ★ Cover photo shows on the listing’s card and first on its page. The rest follow in this order: drag them, or use the arrows.</p>}

            <div className="photo-manager-grid">
                {photos.map((photo, index) => (
                    <div
                        className={"photo-manager-item" + (listing.cover == photo ? " is-cover" : "") + (dragPhoto == photo ? " is-dragging" : "")}
                        key={photo}
                        draggable
                        onDragStart={() => setDragPhoto(photo)}
                        onDragEnd={() => setDragPhoto("")}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            dropOnPhoto(photo);
                        }}>
                        <img src={thumbUrl(photo)} alt="" loading="lazy" onError={(e) => showFullPhoto(e, photo)} />
                        <div className="pm-picks">
                            <button type="button" className={listing.cover == photo ? "pm-pick is-on" : "pm-pick"} aria-pressed={listing.cover == photo} onClick={() => arrange(photos, photo)}>★ {listing.cover == photo ? "Cover" : "Make cover"}</button>
                        </div>
                        <div className="photo-manager-buttons">
                            {confirmPhoto == photo ? (
                                <>
                                    <button type="button" className="admin-btn admin-btn-danger" onClick={() => removePhoto(photo)}>Remove</button>
                                    <button type="button" className="admin-btn" onClick={() => setConfirmPhoto("")}>Keep</button>
                                </>
                            ) : (
                                <>
                                    <button type="button" className="sa-arrow" aria-label="Move earlier" disabled={index == 0} onClick={() => move(photo, -1)}>&#8592;</button>
                                    <button type="button" className="sa-arrow" aria-label="Move later" disabled={index == photos.length - 1} onClick={() => move(photo, 1)}>&#8594;</button>
                                    <button type="button" className={hasFocus(photo) ? "admin-btn pm-has-focus" : "admin-btn"} onClick={() => setFocusing(photo)}>{hasFocus(photo) ? "✓ Focus" : "Focus"}</button>
                                    <button type="button" className="admin-btn" onClick={() => setConfirmPhoto(photo)}>Remove</button>
                                </>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            <div className="item-form-actions">
                <button type="button" className="button button-solid" disabled={uploading} onClick={props.onClose}>Done</button>
            </div>
        </div>
    );
};

export default PhotoManager;
