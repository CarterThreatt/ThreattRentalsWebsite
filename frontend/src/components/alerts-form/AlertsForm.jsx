import "./AlertsForm.css";
import { useState } from "react";
import { useSite } from "../../site";
import FormResult from "../form-result/FormResult";
import Editable from "../editable/Editable";
import Reveal from "../motion/Reveal";

const wants = ["Any home", "1 bedroom", "2 bedrooms", "3 or more bedrooms"];

// "Get availability alerts": people leave their name and email to hear when a home opens up.
// Each sign up goes to the Threatt Rentals sign-up form in Rafter. Its address is on the admin page's
// Site Details tab. Rafter takes the name, email and phone; "Looking for" stays on the form but isn't sent.
const AlertsForm = () => {
    const site = useSite();
    const [values, setValues] = useState({ name: "", email: "", phone: "", topic: "", website: "" });
    const [errors, setErrors] = useState({});
    const [result, setResult] = useState({ type: "", text: "" });
    const [sending, setSending] = useState(false);
    const [sent, setSent] = useState(false);

    const change = (e) => {
        setValues({ ...values, [e.target.name]: e.target.value });
        setErrors({ ...errors, [e.target.name]: "" });
    };

    const submit = async (e) => {
        e.preventDefault();
        const found = {};
        if (values.name.trim().length < 2) {
            found.name = "Please fill in your name.";
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
            found.email = "Please fill in a real email address.";
        }
        setErrors(found);
        if (Object.keys(found).length > 0) {
            setResult({ type: "error", text: "Please fix the fields marked in red." });
            return;
        }
        setSending(true);
        setResult({ type: "pending", text: "Signing you up..." });
        try {
            const response = await fetch(site.rafter_signup, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name: values.name.trim(), email: values.email.trim(), phone: values.phone.trim(), website: values.website })
            });
            if (!response.ok) {
                const data = await response.json().catch(() => ({}));
                setResult({ type: "error", text: data.error || "Sorry, that didn’t go through. Please try again in a moment." });
                setSending(false);
                return;
            }
            setSent(true);
        } catch (error) {
            setResult({ type: "error", text: "Sorry, that didn’t go through. Please try again in a moment." });
        }
        setSending(false);
    };

    return (
        <section className="alerts" id="alerts">
            <div className="inner alerts-grid">
                <Reveal className="alerts-text">
                    <Editable k="alerts.title" as="h2">Hear about the next one.</Editable>
                    <Editable k="alerts.text" as="p" className="lead">Homes don’t stay open long. Leave your email, and we’ll write to you when one is ready to rent.</Editable>
                </Reveal>

                <div className="alerts-card">
                    {sent ? (
                        <div className="alerts-sent">
                            <h3>You’re on the list, {values.name.trim().split(" ")[0]}</h3>
                            <p>Check <b>{values.email.trim()}</b> for a link to confirm, and we’ll email you when a home opens up.</p>
                        </div>
                    ) : (
                        <form onSubmit={submit} noValidate>
                            <label className={errors.name ? "form-field invalid" : "form-field"}>
                                Name
                                <input type="text" name="name" value={values.name} onChange={change} autoComplete="name" />
                                <span className="form-field-error">{errors.name}</span>
                            </label>
                            <label className={errors.email ? "form-field invalid" : "form-field"}>
                                Email
                                <input type="email" name="email" value={values.email} onChange={change} autoComplete="email" />
                                <span className="form-field-error">{errors.email}</span>
                            </label>
                            <div className="alerts-row">
                                <label className="form-field">
                                    <span>Phone <span className="alerts-optional">optional</span></span>
                                    <input type="tel" name="phone" value={values.phone} onChange={change} autoComplete="tel" />
                                </label>
                                <label className="form-field">
                                    Looking for
                                    <select name="topic" value={values.topic} onChange={change}>
                                        <option value="">Any home</option>
                                        {wants.slice(1).map((want) => <option key={want}>{want}</option>)}
                                    </select>
                                </label>
                            </div>
                            {/* a hidden box only spam bots fill in */}
                            <input className="alerts-trap" type="text" name="website" value={values.website} onChange={change} tabIndex="-1" autoComplete="off" aria-hidden="true" />
                            <button type="submit" className="button button-solid" disabled={sending}>Tell me when one opens</button>
                            <FormResult type={result.type} text={result.text} />
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
};

export default AlertsForm;
