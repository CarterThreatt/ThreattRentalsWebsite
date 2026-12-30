import "./SiteCredit.css";
import { useState, useEffect } from "react";
import axios from "axios";
import { API_URL } from "../../config";
import { authOptions } from "../admin/auth";

// The line under the footer that says who built the website, linking to cthreatt.com.
// It's on unless someone turns it off: while editing a page ("Edit this page"), a switch shows on this line,
// and that's the only place it's changed. Saved on the server as the "site-credit" setting.
//   editing  true while edit mode is on (from Layout)
//   token    the signed-in admin's token, for saving the switch
const SiteCredit = (props) => {
    const [show, setShow] = useState(true);
    const [saving, setSaving] = useState(false);
    const [problem, setProblem] = useState("");

    useEffect(() => {
        const load = async () => {
            try {
                const response = await axios.get(API_URL + "/api/settings/site-credit");
                setShow(response.data.show !== false);
            } catch (error) {
                // the line stays as it is
            }
        };
        load();
    }, []);

    const change = async (e) => {
        const next = e.target.checked;
        setSaving(true);
        setProblem("");
        try {
            await axios.put(API_URL + "/api/settings/site-credit", { show: next }, authOptions(props.token));
            setShow(next);
        } catch (error) {
            setProblem("That didn’t save. Try again.");
        }
        setSaving(false);
    };

    if (!show && !props.editing) {
        return null;
    }

    return (
        <div className={show ? "site-credit" : "site-credit is-hidden"}>
            <div className="site-credit-inner">
                <a href="https://cthreatt.com" target="_blank" rel="noopener">Website by Carter Threatt</a>
                {props.editing && props.token && (
                    <label className="site-credit-switch">
                        <input type="checkbox" checked={show} disabled={saving} onChange={change} />
                        {show ? "Shown on every page" : "Hidden from visitors"}
                        {problem && <span className="site-credit-problem">{problem}</span>}
                    </label>
                )}
            </div>
        </div>
    );
};

export default SiteCredit;
