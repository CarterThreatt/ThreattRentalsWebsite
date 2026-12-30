import axios from "axios";
import { useState, useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import { API_URL } from "../../config";
import { serverMessage } from "../../api";
import StatusMessage from "../status-message/StatusMessage";
import FormResult from "../form-result/FormResult";
import { authOptions } from "./auth";

// the boxes on the form: [name, label, hint]
const boxes = [
    ["phone", "Phone number", "In the menu, the footer and the big line at the end of each page."],
    ["emergency_phone", "Emergency number", "On the Tenants page, for repairs that can’t wait."],
    ["email", "Email", "The one people see. Where forms send is on the Form Settings tab."],
    ["address_1", "Mailing address, line 1", ""],
    ["address_2", "Mailing address, line 2", ""],
    ["area", "Area", "Where your homes are. Google reads this."],
    ["portal_url", "Tenant portal link", "Every Tenant portal button goes here. Empty hides those buttons."],
    ["apply_url", "Application link", "Where Apply buttons go, unless a home has its own link. Empty sends people to the Contact page with Applying picked."],
    ["rafter_signup", "Availability alerts: Rafter sign-up form", "Where the availability alerts form sends people. In Rafter, it’s the web address after action= in the sign-up form’s code."],
    ["facebook", "Facebook link", "Optional. Shows in the footer."],
    ["instagram", "Instagram link", "Optional. Shows in the footer."]
];

// The Site Details tab: the phone number, email, address and links used across the whole site, in one place.
const DetailsAdmin = (props) => {
    const { setDetails } = useOutletContext();
    const [values, setValues] = useState(null);
    const [failed, setFailed] = useState(false);
    const [saving, setSaving] = useState(false);
    const [result, setResult] = useState({ type: "", text: "" });

    useEffect(() => {
        const load = async () => {
            try {
                const response = await axios.get(API_URL + "/api/settings/details");
                setValues(response.data);
            } catch (error) {
                setFailed(true);
            }
        };
        load();
    }, []);

    const change = (e) => {
        setValues({ ...values, [e.target.name]: e.target.value });
        setResult({ type: "", text: "" });
    };

    const save = async (e) => {
        e.preventDefault();
        setSaving(true);
        setResult({ type: "pending", text: "Saving..." });
        try {
            const response = await axios.put(API_URL + "/api/settings/details", values, authOptions(props.token));
            setValues(response.data);
            // the menu and footer change right away
            setDetails((old) => ({ ...old, ...response.data }));
            setResult({ type: "success", text: "Saved. It’s changed everywhere on the site." });
        } catch (error) {
            setResult({ type: "error", text: serverMessage(error, "Sorry, it could not be saved.").replace("The server said no: ", "") });
        }
        setSaving(false);
    };

    return (
        <section className="admin-section">
            <div className="admin-section-head">
                <h2>Site Details</h2>
            </div>
            <p className="admin-hint">Your phone number, email, address and links. Change one here and it changes everywhere on the website.</p>
            {failed && <StatusMessage kind="error" title="The details did not load" text="Refresh the page to try again." />}
            {!values && !failed && <StatusMessage kind="loading" title="Loading..." text="Getting the details." />}
            {values && (
                <form onSubmit={save} noValidate>
                    {boxes.map(([name, label, hint]) => (
                        <label className="form-field" key={name}>
                            {label}
                            <input type="text" name={name} value={values[name] || ""} onChange={change} autoCapitalize="none" />
                            {hint && <span className="form-field-hint">{hint}</span>}
                        </label>
                    ))}
                    <button type="submit" className="button button-solid" disabled={saving}>Save</button>
                    <FormResult type={result.type} text={result.text} />
                </form>
            )}
        </section>
    );
};

export default DetailsAdmin;
