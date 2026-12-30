import "./Apply.css";
import PageHero from "../../components/page-hero/PageHero";
import SectionHeading from "../../components/section-heading/SectionHeading";
import CtaBand from "../../components/cta-band/CtaBand";
import Button from "../../components/button/Button";
import ButtonLink from "../../components/button/ButtonLink";
import EqualHousing from "../../components/equal-housing/EqualHousing";
import Editable from "../../components/editable/Editable";
import Reveal from "../../components/motion/Reveal";
import { applyLink, contactToApply } from "../../listings";
import { useSite } from "../../site";

// the steps, in order: [key, title, what happens]
const steps = [
    ["apply", "Apply", "Pick a home and send us an application. It’s free. We ask for it before a showing, so nobody drives out to a home that won’t work for them."],
    ["see", "See the home", "We read your application, mainly your proof of income. If it looks right, we’ll set a time for you to walk through."],
    ["check", "Credit and background check", "If you want the home, a $40 fee covers the credit and background check. You’ll sign a form that lets us run it."],
    ["sign", "Sign and move in", "We’ll send your lease to sign online. Your deposit holds the home, and we’ll set a day to hand you the keys."]
];

// what everyone who applies has to meet, the same for every home: [key, title, the rules]
const rules = [
    ["who", "Who applies", ["The main applicant is at least 21.", "Everyone 18 or older who will live in the home applies, with a valid photo ID."]],
    ["income", "Income", ["Your household earns at least 3 times the monthly rent. We don’t make exceptions to this one.", "It’s steady, and we can verify it. Temporary work and unemployment benefits don’t count."]],
    ["work", "Work", ["You’ve been at your current job for at least 6 months without a break."]],
    ["history", "Rental history", ["We’ll turn down an application with a past eviction, or a notice to vacate for breaking a lease.", "The same goes for a bad landlord reference or a history of late rent.", "Give us real contact information for every landlord. Missing or false contacts mean a denial."]],
    ["check", "Credit and background", ["Every applicant has a credit and background check."]],
    ["note", "Good to know", ["Meeting these doesn’t guarantee approval.", "It isn’t first come, first served.", "The final decision is ours."]]
];

// what to have ready: [key, title, text]
const ready = [
    ["who", "Who’s moving in", "The name of everyone who will live in the home, and a photo ID for each adult."],
    ["income", "Proof of income", "Your last 8 pay stubs if you’re paid weekly, or your last 4 if you’re paid every two weeks."],
    ["history", "Where you’ve lived", "Your past addresses, and a phone number or email for each landlord."],
    ["pets", "Pets", "Tell us about them up front: what kind, how many and how big. Rules can differ from home to home."]
];

// what comes between applying and moving in: [key, title, text]
const before = [
    ["hold", "We don’t hold homes during screening", "Finish your credit and background check as soon as you can. If the home leases first, we’ll offer you our other open homes under the same application."],
    ["insurance", "Insurance before you move in", "Show us proof of liability insurance with a pet endorsement of at least $250,000, listing Threatt Rentals, LLC as an additional insured."]
];

// How to apply. Every word here can be changed with "Edit this page".
const Apply = () => {
    const site = useSite();
    const portal = applyLink(null, site);
    return (
        <main id="apply" className="page">
            <PageHero
                title={<Editable k="apply.title">How to apply.</Editable>}
                intro={<Editable k="apply.intro">Applying is free and comes first. Then you see the home, and only pay for the background check if you want it.</Editable>}>
                <div className="button-row">
                    <ButtonLink to="/listings" text="See homes" />
                    {portal && <Button href={portal} text="Start an application" kind="line" />}
                </div>
            </PageHero>

            <section className="content-section">
                <div className="inner">
                    <SectionHeading title={<Editable k="apply.steps-title">What happens, in order</Editable>} />
                    <ol className="apply-steps">
                        {steps.map(([key, title, text]) => (
                            <Reveal as="li" key={key} amount={0.4}>
                                <Editable k={"apply.step-" + key + "-title"} as="h3">{title}</Editable>
                                <Editable k={"apply.step-" + key + "-text"} as="p">{text}</Editable>
                            </Reveal>
                        ))}
                    </ol>
                </div>
            </section>

            <section className="content-section content-section-alt" id="requirements">
                <div className="inner">
                    <SectionHeading
                        title={<Editable k="apply.rules-title">What we require</Editable>}
                        intro={<Editable k="apply.rules-intro">Read these before you apply. They’re the same for everyone and every home.</Editable>} />
                    <div className="grid-3">
                        {rules.map(([key, title, list], index) => (
                            <Reveal key={key} className="info-card" delay={(index % 3) * 0.08}>
                                <Editable k={"apply.rule-" + key + "-title"} as="h3">{title}</Editable>
                                <Editable k={"apply.rule-" + key} rich><ul>{list.map((rule) => <li key={rule}>{rule}</li>)}</ul></Editable>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="content-section">
                <div className="inner">
                    <SectionHeading title={<Editable k="apply.ready-title">What to have ready</Editable>} />
                    <div className="grid-2">
                        {ready.map(([key, title, text], index) => (
                            <Reveal key={key} className="info-card" delay={(index % 2) * 0.08}>
                                <Editable k={"apply.ready-" + key + "-title"} as="h3">{title}</Editable>
                                <Editable k={"apply.ready-" + key} rich><p>{text}</p></Editable>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="content-section content-section-alt">
                <div className="inner">
                    <SectionHeading title={<Editable k="apply.before-title">Before you move in</Editable>} />
                    <div className="grid-2">
                        {before.map(([key, title, text], index) => (
                            <Reveal key={key} className="info-card" delay={index * 0.08}>
                                <Editable k={"apply.before-" + key + "-title"} as="h3">{title}</Editable>
                                <Editable k={"apply.before-" + key} as="p">{text}</Editable>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="content-section">
                <div className="inner apply-fair">
                    <EqualHousing className="apply-fair-mark" />
                    <div>
                        <h2><Editable k="apply.fair-title">Equal Housing Opportunity</Editable></h2>
                        <Editable k="apply.fair-text" rich className="prose">
                            <p>Everyone who applies is held to the same standards. We follow the Fair Housing Act, and we never turn someone down because of race, color, religion, sex, national origin, disability or having children.</p>
                        </Editable>
                    </div>
                </div>
            </section>

            <CtaBand title={<Editable k="apply.cta-title">Not sure about something? Call us first.</Editable>}>
                {portal ? <Button href={portal} text="Start an application" kind="white" /> : <ButtonLink to={contactToApply()} text="Ask to apply" kind="white" />}
                <ButtonLink to="/listings" text="See homes" kind="light" />
            </CtaBand>
        </main>
    );
};

export default Apply;
