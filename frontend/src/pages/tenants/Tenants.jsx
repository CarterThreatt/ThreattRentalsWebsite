import "./Tenants.css";
import { useState } from "react";
import PageHero from "../../components/page-hero/PageHero";
import SectionHeading from "../../components/section-heading/SectionHeading";
import CtaBand from "../../components/cta-band/CtaBand";
import Button from "../../components/button/Button";
import ButtonLink from "../../components/button/ButtonLink";
import Editable from "../../components/editable/Editable";
import { useContent } from "../../components/editable/content";
import Reveal from "../../components/motion/Reveal";
import { useSite, telLink } from "../../site";

// setting up the tenant portal, from the Tenant Portal Guide: [key, title, text]
const setup = [
    ["invite", "Open your invitation email", "Look for an email from us titled “Your tenant portal for” and your property’s name, and tap Set up your account. The link works for 7 days."],
    ["password", "Choose a password", "Use at least 10 characters."],
    ["second", "Set up two-step sign-in", "A passkey, which uses your phone’s face, fingerprint or PIN, is the easiest. An authenticator app works too."],
    ["codes", "Save your recovery codes", "Each one signs you in once if you lose your phone. Keep them somewhere safe, because you won’t see them again."]
];

// sign-in trouble: [key, question, answer]
const trouble = [
    ["password", "I forgot my password", "On the sign-in page, tap “Forgot your password?” and enter your email. We’ll email you a link to choose a new one. It works for 1 hour."],
    ["phone", "I lost my phone or security key", "At the second step, choose “Lost your phone or key? Use a recovery code” and type one of your saved codes. Then add a new passkey or authenticator app in your account settings."],
    ["codes", "I don’t have my recovery codes either", "Contact us. We can reset your two-step sign-in so you can set it up again."],
    ["link", "My invitation link doesn’t work", "It may have expired or already been used. Ask us to send a new one."],
    ["rafter", "Why do some screens say Rafter?", "Rafter is the software that runs the portal. Your account, lease and payments are with Threatt Rentals."]
];

// one question that opens when tapped. While editing they're all open, so the answers can be changed.
const Question = (props) => {
    const { editing } = useContent();
    const [open, setOpen] = useState(false);
    const showing = open || editing;
    return (
        <div className={showing ? "tenants-question open" : "tenants-question"}>
            <h3>
                {editing ? <Editable k={"tenants.trouble-" + props.id + "-title"}>{props.title}</Editable> : (
                    <button type="button" aria-expanded={showing} onClick={() => setOpen(!open)}>
                        <Editable k={"tenants.trouble-" + props.id + "-title"}>{props.title}</Editable>
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>
                    </button>
                )}
            </h3>
            <div className="tenants-answer"><div><Editable k={"tenants.trouble-" + props.id} as="p">{props.text}</Editable></div></div>
        </div>
    );
};

// For the people who live in our homes: rent, repairs, setting up the portal, and who runs each utility.
const Tenants = () => {
    const site = useSite();
    return (
        <main id="tenants" className="page">
            <PageHero
                title={<Editable k="tenants.title">For our tenants.</Editable>}
                intro={<Editable k="tenants.intro">Rent is due on the 1st. Pay it, ask for a repair and send us messages in your tenant portal.</Editable>}>
                <div className="button-row">
                    {site.portal_url && <Button href={site.portal_url} text="Open the tenant portal" />}
                    <a className="button button-line" href="#setup" onClick={(e) => { e.preventDefault(); document.getElementById("setup").scrollIntoView({ behavior: "smooth" }); }}>Set up your account</a>
                </div>
            </PageHero>

            <section className="content-section" id="repairs">
                <div className="inner tenants-repairs">
                    <Reveal>
                        <Editable k="tenants.repairs-title" as="h2">Something broken?</Editable>
                        <Editable k="tenants.repairs-text" rich className="prose">
                            <p>Send a repair request in your tenant portal. Describe the problem, add photos, and tell us when someone can come in. You’ll get updates as it’s scheduled and finished.</p>
                        </Editable>
                        <div className="button-row">
                            {site.portal_url && <Button href={site.portal_url} text="Ask for a repair" />}
                        </div>
                    </Reveal>
                    <Reveal className="tenants-emergency" delay={0.1}>
                        <Editable k="tenants.emergency-title" as="h3">If it can’t wait, call.</Editable>
                        <Editable k="tenants.emergency-text" as="p">Water leaking, no heat in winter, or anything unsafe.</Editable>
                        <a className="tenants-phone" href={telLink(site.emergency_phone)}>{site.emergency_phone}</a>
                        <Editable k="tenants.emergency-911" as="p" className="tenants-911">Fire, smoke or a gas smell: get everyone out and call 911 first.</Editable>
                    </Reveal>
                </div>
            </section>

            <section className="content-section content-section-alt" id="setup">
                <div className="inner">
                    <SectionHeading
                        title={<Editable k="tenants.setup-title">Set up your tenant portal</Editable>}
                        intro={<Editable k="tenants.setup-intro">It takes about five minutes. You’ll need your email and your phone or computer.</Editable>} />
                    <ol className="apply-steps tenants-setup">
                        {setup.map(([key, title, text]) => (
                            <Reveal as="li" key={key} amount={0.4}>
                                <Editable k={"tenants.setup-" + key + "-title"} as="h3">{title}</Editable>
                                <Editable k={"tenants.setup-" + key} as="p">{text}</Editable>
                            </Reveal>
                        ))}
                    </ol>
                    <div className="tenants-trouble">
                        <Editable k="tenants.trouble-title" as="h2">Trouble signing in?</Editable>
                        <div>{trouble.map(([key, title, text]) => <Question key={key} id={key} title={title} text={text} />)}</div>
                    </div>
                </div>
            </section>

            <section className="content-section" id="utilities">
                <div className="inner">
                    <SectionHeading
                        title={<Editable k="tenants.utilities-title">Utilities</Editable>}
                        intro={<Editable k="tenants.utilities-intro">These companies serve the area around our homes. Not sure which one is yours? Check your lease or ask us.</Editable>} />
                    <div className="grid-3">
                        <Reveal className="info-card">
                            <Editable k="tenants.water-title" as="h3">Water</Editable>
                            <Editable k="tenants.water" rich>
                                <p>Some homes have a well. The others use Chesterfield County Rural Water.</p>
                                <p><a href="tel:843-623-6090">843-623-6090</a><br /><a href="https://www.ccrwc.net">ccrwc.net</a></p>
                            </Editable>
                        </Reveal>
                        <Reveal className="info-card" delay={0.08}>
                            <Editable k="tenants.electric-title" as="h3">Electric</Editable>
                            <Editable k="tenants.electric" rich>
                                <p>Lynches River Electric Cooperative. You can pay your bill online with their SmartHub.</p>
                                <p><a href="tel:843-672-6111">843-672-6111</a><br /><a href="https://www.lynchesriver.com">lynchesriver.com</a></p>
                            </Editable>
                        </Reveal>
                        <Reveal className="info-card" delay={0.16}>
                            <Editable k="tenants.internet-title" as="h3">Internet</Editable>
                            <Editable k="tenants.internet" rich>
                                <p>RiverNet Connect, <a href="tel:843-675-3200">843-675-3200</a>, <a href="https://www.rivernetconnect.com">rivernetconnect.com</a></p>
                                <p>Sandhill Telephone Cooperative, <a href="tel:843-658-3434">843-658-3434</a>, <a href="https://www.shtc.net">shtc.net</a></p>
                            </Editable>
                        </Reveal>
                    </div>
                </div>
            </section>

            <CtaBand title={<Editable k="tenants.cta-title">Need something else? Call us.</Editable>}>
                <ButtonLink to="/contact?topic=I’m a current tenant" text="Send a message" kind="white" />
            </CtaBand>
        </main>
    );
};

export default Tenants;
