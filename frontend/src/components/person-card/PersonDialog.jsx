import "./PersonDialog.css";
import { useState } from "react";
import Dialog from "../dialog/Dialog";
import PhotoViewer from "../photo-viewer/PhotoViewer";
import { imageUrl } from "../../api";
import SmartImage from "../smart-image/SmartImage";

// The bio pop up for a team member.
// Clicking their photo opens it big, in the same viewer the listings use.
const PersonDialog = (props) => {
    const paragraphs = (props.person.bio || "").split("\n").filter((line) => line.trim() != "");
    const [bigPhoto, setBigPhoto] = useState(false);

    return (
        <>
            <Dialog eyebrow={props.eyebrow} title={props.person.name} closeDialog={props.closeDialog}>
                <div className="person-dialog">
                    {props.person.img_url && (
                        <button type="button" className="person-dialog-photo" aria-label={"See " + props.person.name + "’s photo larger"} onClick={() => setBigPhoto(true)}>
                            <SmartImage src={imageUrl(props.person.img_url)} alt={props.person.name} />
                        </button>
                    )}
                    <div>
                        {paragraphs.length == 0 ? (
                            <p className="person-dialog-soon">Bio coming soon.</p>
                        ) : (
                            paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)
                        )}
                    </div>
                </div>
            </Dialog>
            {/* comes after the bio so its Escape key closes the photo first, not the bio */}
            {bigPhoto && <PhotoViewer photos={[props.person.img_url]} index={0} title={props.person.name} captions={[props.person.name]} showPhoto={() => {}} closeViewer={() => setBigPhoto(false)} />}
        </>
    );
};

export default PersonDialog;
