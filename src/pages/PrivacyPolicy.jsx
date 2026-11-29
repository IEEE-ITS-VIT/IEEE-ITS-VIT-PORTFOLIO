import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import Seo from '../components/Seo'
import Section from '../components/Section'
import { Reveal } from '../components/Reveal'

export default function PrivacyPolicy() {
    const lastUpdated = 'November 29, 2026'

    return (
        <>
            <Seo
                title="Privacy Policy"
                description="Privacy Policy for IEEE Information Theory Society - Student Branch Chapter, VIT Vellore. Learn how we handle your data across our blogs, vlogs, event portals, and member services."
            />
            <PageHeader
                page="privacy"
                title="Privacy Policy"
                overline="Legal & Privacy"
                subtitle="How IEEE ITS - VIT Chapter collects, protects, and respects your data across our website, portals, and media."
                wide
            />

            <Section id="privacy.main" className="section" style={{ borderTop: 0 }}>
                <div className="wrap" style={{ maxWidth: 840 }}>
                    <Reveal>
                        <div className="prose" style={{ maxWidth: '100%' }}>
                            <p className="lead" style={{ marginTop: 0 }}>
                                <strong>IEEE Information Theory Society – Student Branch Chapter, VIT Vellore</strong> (&quot;IEEE ITS VIT&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) is committed to protecting your personal information and respecting your privacy. This Privacy Policy explains what data we collect, how it is used, and the choices you have across our website (<Link to="/">ieee-its-vit.vercel.app</Link>), including our Knowledge Hub (Blogs), media channels (Vlogs), event and recruitment portals, and interactive features.
                            </p>

                            <div className="notice" style={{ margin: '2em 0', borderLeft: '3px solid var(--accent)', background: 'var(--surface-2)', padding: '16px 20px', borderRadius: 'var(--radius-sm)' }}>
                                <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--text)' }}>
                                    <strong>Last Updated:</strong> {lastUpdated} · Effective for all visitors, registered members, event participants, and recruitment candidates of IEEE ITS VIT.
                                </p>
                            </div>

                            <h2>1. Chapter Scope & Identity</h2>
                            <p>
                                IEEE ITS VIT is a recognized student branch chapter of the IEEE Information Theory Society, operating within the School of Computer Science and Engineering (SCORE) at Vellore Institute of Technology (VIT), Vellore, Tamil Nadu, India. Our online platforms serve to educate, coordinate academic and technical initiatives, manage chapter recruitment, and organize flagship events such as <strong>ic-ETITE</strong>, <strong>Quanta</strong>, and the <strong>BOLT Hackathon</strong>.
                            </p>

                            <h2>2. Information We Collect</h2>
                            <p>We collect only the minimum information necessary to provide chapter services, coordinate events, and publish educational content:</p>

                            <h3>A. Member Accounts & Authentication</h3>
                            <ul>
                                <li><strong>Registration Details:</strong> Name, email address, password (securely hashed using cryptographic <code>scrypt</code> algorithms), mobile number, and VIT registration number.</li>
                                <li><strong>Profile Details:</strong> Member type, assigned technical domains, executive or committee roles, and optional links to public profiles (LinkedIn, GitHub, personal portfolios).</li>
                                <li><strong>Session Identifiers:</strong> Secure, cryptographically signed, <code>HttpOnly</code> session tokens to keep you logged in safely without storing plaintext passwords in browser storage.</li>
                            </ul>

                            <h3>B. Event Registrations & Portals</h3>
                            <ul>
                                <li><strong>Team Information:</strong> Team names, generated join codes, roster memberships, and project tracks.</li>
                                <li><strong>Project Submissions:</strong> Code repository links, presentation decks, project summaries, and evaluation criteria responses submitted during competitive rounds (e.g. hackathons and paper symposiums).</li>
                                <li><strong>Certificates & Scoring:</strong> Evaluator rubric ratings, round qualification records, and attendance records used to generate and issue digital participation or winner certificates.</li>
                            </ul>

                            <h3>C. Recruitment Applications</h3>
                            <ul>
                                <li><strong>Applicant Records:</strong> Chosen domains (Web Development, Technical, Management, Design, Publicity, Editorial, Outreach, etc.), written questionnaire responses, and uploaded resume/portfolio URLs.</li>
                                <li><strong>Technical Assessments:</strong> Responses provided in domain-specific aptitude and coding tests conducted on our recruitment platform.</li>
                            </ul>

                            <h3>D. Merchandise & Community Inquiries</h3>
                            <ul>
                                <li><strong>Merch Reservations:</strong> Name, contact email/phone, jacket/hoodie size selection, and order reference identifiers. <em>Note: Our platform does not process, store, or handle credit/debit card numbers or online payment credentials; all reservations are settled in-person via authorized campus channels.</em></li>
                                <li><strong>Contact & Suggestions:</strong> Queries, suggestions, and feedback submitted via our query forms, delivered securely to authorized chapter leadership via SMTP notifications.</li>
                                <li><strong>Newsletter Subscriptions:</strong> Email addresses provided voluntarily on our Knowledge Hub to receive updates on new blog releases.</li>
                            </ul>

                            <h2>3. Blogs, Vlogs & Multimedia Content</h2>
                            <p>
                                Our website features rich educational content, community videos, and photography from campus life. Here is how privacy is addressed across each:
                            </p>

                            <h3>A. Blogs & Knowledge Hub</h3>
                            <p>
                                Articles published on our blog (including deep dives on cybersecurity incidents, digital policy, and network architecture) are authored by chapter members, research groups, or guest contributors. We do not track individual reading behavior across third-party ad networks. Reading metrics are logged strictly in aggregate to identify topics that benefit our student community.
                            </p>

                            <h3>B. Vlogs & Video Media</h3>
                            <p>
                                Our Vlogs page embeds video content hosted on YouTube. When playing embedded videos, YouTube may collect analytics and set cookies governed by the <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a>. We configure embedded players to minimize tracking wherever supported by third-party APIs.
                            </p>

                            <h3>C. Moments Gallery & Photo Consent</h3>
                            <p>
                                The <strong>Moments</strong> section features photographs taken during chapter workshops, hackathons, guest lectures, club inaugurations, and conference expos (such as ic-ETITE and Quanta).
                            </p>
                            <ul>
                                <li>Photos are taken in public campus settings with implied consent from attendees and chapter members.</li>
                                <li><strong>Photo Removal Policy:</strong> If your photograph appears in our gallery or event recaps and you wish to have it removed, blurred, or untagged, please email us at <a href="mailto:ieeeits@vit.ac.in">ieeeits@vit.ac.in</a> with the photo link. Our web team will process your request within 48 hours.</li>
                            </ul>

                            <h2>4. Technical Infrastructure & Cookies</h2>
                            <p>We do not use invasive third-party marketing trackers or ad retargeting pixels. We use:</p>
                            <ul>
                                <li><strong>Strictly Necessary Cookies:</strong> Secure <code>HttpOnly</code> cookies for authenticating logged-in members and maintaining administrative session integrity.</li>
                                <li><strong>Local Storage:</strong> Used solely for client-side display preferences, such as preloader animations, dismissed announcement popups, and light/dark theme settings.</li>
                                <li><strong>Content Delivery & Media CDN:</strong> Images and static assets are delivered via Cloudflare edge routing and ImageKit CDN for optimized performance and responsive display.</li>
                            </ul>

                            <h2>5. How We Protect and Retain Data</h2>
                            <p>
                                All database operations are stored in Cloudflare D1 with strict role-based access controls. Administrative permissions follow the principle of least privilege: editors manage event and blog content, while only designated root chapter administrators have system-level access. Sensitive accounts (such as protected core web team profiles) cannot be altered or removed by general administrative actions.
                            </p>
                            <p>
                                We retain member profile information for the duration of the student&apos;s active tenure with the chapter. Recruitment submissions are archived securely following the recruitment cycle.
                            </p>

                            <h2>6. Data Sharing & Third-Party Disclosure</h2>
                            <p>
                                We <strong>never sell, rent, or trade</strong> your personal data to commercial third parties. Information is disclosed only under the following limited circumstances:
                            </p>
                            <ul>
                                <li><strong>Institutional Oversight:</strong> Coordination with VIT University administrative bodies, faculty guides, and IEEE Student Branch Vellore when required for official approvals or conference proceedings (e.g. IEEE Xplore submissions for ic-ETITE).</li>
                                <li><strong>Infrastructure Service Providers:</strong> Trusted platform hosts (Vercel, Cloudflare, ImageKit) that process data strictly to deliver our website infrastructure.</li>
                                <li><strong>Legal Obligations:</strong> Compliance with applicable laws, college regulations, or university safety policies.</li>
                            </ul>

                            <h2>7. Your Rights & Choices</h2>
                            <p>As a student, member, or visitor, you have full control over your information:</p>
                            <ul>
                                <li><strong>Access & Review:</strong> View and update your profile details, domains, and social links at any time in the <Link to="/join">Member Portal</Link>.</li>
                                <li><strong>Unsubscribe:</strong> Unsubscribe from email updates or blog notifications by reaching out to our editorial lead.</li>
                                <li><strong>Account Deletion:</strong> Request full erasure of your account and related records by emailing our web administration team.</li>
                            </ul>

                            <h2>8. Contact & Faculty Guidance</h2>
                            <p>
                                If you have questions about this Privacy Policy, your personal data, or our technical security practices, please contact us:
                            </p>
                            <ul>
                                <li><strong>Email:</strong> <a href="mailto:ieeeits@vit.ac.in">ieeeits@vit.ac.in</a></li>
                                <li><strong>Faculty Coordinator:</strong> Dr. Raghavan R, SCORE, VIT Vellore</li>
                                <li><strong>Chapter Office:</strong> Technology Tower / SCORE, Vellore Institute of Technology, Katpadi, Vellore, Tamil Nadu – 632014, India</li>
                                <li><strong>Web Team Feedback:</strong> <Link to="/suggestions">Submit a suggestion</Link> or <Link to="/contact">send a message</Link></li>
                            </ul>
                        </div>
                    </Reveal>
                </div>
            </Section>
        </>
    )
}
