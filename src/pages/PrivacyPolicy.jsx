import { Link } from 'react-router-dom'
import { useSite } from '../context/SiteContext'
import { sanitizeHtml } from '../lib/safe'
import PageHeader from '../components/PageHeader'
import Seo from '../components/Seo'
import Section from '../components/Section'
import { Reveal } from '../components/Reveal'

export default function PrivacyPolicy() {
    const { settings } = useSite()
    const cfg = settings.privacy || {}

    const lastUpdated   = cfg.lastUpdated     || 'November 29, 2026'
    const contactEmail  = cfg.contactEmail    || 'ieeeits@vit.ac.in'
    const faculty1      = cfg.faculty1        || 'Prof. John Singh K, Dept. of CSE, VIT Vellore'
    const faculty2      = cfg.faculty2        || 'Dr. Raghavan R, SCORE, VIT Vellore'
    const campusAddress = cfg.campusAddress   || 'SCORE, Vellore Institute of Technology, Katpadi, Vellore, Tamil Nadu – 632014, India'
    const retentionNote = cfg.retentionNote   || 'We retain member profile information for the duration of the student\'s active tenure with the chapter. Recruitment submissions are archived securely following the recruitment cycle.'
    const bodyHtml      = cfg.bodyHtml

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
                        {bodyHtml ? (
                            <div className="prose" style={{ maxWidth: '100%' }} dangerouslySetInnerHTML={{ __html: sanitizeHtml(bodyHtml) }} />
                        ) : (
                            <div className="prose" style={{ maxWidth: '100%' }}>
                                <p className="lead" style={{ marginTop: 0 }}>
                                <strong>IEEE Information Theory Society – Student Branch Chapter, VIT Vellore</strong> (&quot;IEEE ITS VIT&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) is committed to protecting your personal information and respecting your privacy. This Privacy Policy explains what data we collect, how it is used, and the choices you have across our website (<Link to="/">ieee-its-vit.vercel.app</Link>), including our Knowledge Hub (Blogs), media channels (Vlogs), event and recruitment portals, and interactive features.
                            </p>

                            <div className="notice" style={{ margin: '2em 0', borderLeft: '3px solid var(--accent)', background: 'var(--surface-2)', padding: '16px 20px', borderRadius: 'var(--radius-sm)' }}>
                                <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--text)' }}>
                                    <strong>Last Updated:</strong> {lastUpdated} · Effective for all visitors, registered members, event participants, and recruitment candidates of IEEE ITS VIT.
                                </p>
                            </div>

                            <h2>1. Chapter Scope &amp; Identity</h2>
                            <p>
                                IEEE ITS VIT is a recognized student branch chapter of the IEEE Information Theory Society, operating within the School of Computer Science and Engineering (SCORE) at Vellore Institute of Technology (VIT), Vellore, Tamil Nadu, India. Our online platforms serve to educate, coordinate academic and technical initiatives, manage chapter recruitment, and organize flagship events such as <strong>ic-ETITE</strong>, <strong>Quanta</strong>, and the <strong>BOLT Hackathon</strong>.
                            </p>

                            <h2>2. Information We Collect</h2>
                            <p>We collect only the minimum information necessary to provide chapter services, coordinate events, and publish educational content:</p>

                            <h3>A. Member Accounts &amp; Authentication</h3>
                            <ul>
                                <li><strong>Registration Details:</strong> Name, email address, password (securely hashed using cryptographic <code>scrypt</code> algorithms), mobile number, and VIT registration number.</li>
                                <li><strong>Profile Details:</strong> Member type, assigned technical domains, executive or committee roles, and optional links to public profiles (LinkedIn, GitHub, personal portfolios).</li>
                                <li><strong>Session Identifiers:</strong> Secure, cryptographically signed, <code>HttpOnly</code> session tokens to keep you logged in safely without storing plaintext passwords in browser storage.</li>
                            </ul>

                            <h3>B. Event Registrations &amp; Portals</h3>
                            <ul>
                                <li><strong>Team Information:</strong> Team names, generated join codes, roster memberships, and project tracks.</li>
                                <li><strong>Project Submissions:</strong> Code repository links, presentation decks, project summaries, and evaluation criteria responses submitted during competitive rounds (e.g. hackathons and paper symposiums).</li>
                                <li><strong>Certificates &amp; Scoring:</strong> Evaluator rubric ratings, round qualification records, and attendance confirmation for certificate generation.</li>
                            </ul>

                            <h3>C. Blogs &amp; Subscriptions</h3>
                            <ul>
                                <li><strong>Email Subscriptions:</strong> Optionally submitted email addresses for blog or vlog update notifications. We do not send spam; you can unsubscribe at any time.</li>
                                <li><strong>Blog Content:</strong> Articles, images, and author attributions submitted by chapter members for the Knowledge Hub are published as educational content under creative commons principles.</li>
                            </ul>

                            <h3>D. Vlogs &amp; Media</h3>
                            <ul>
                                <li><strong>YouTube Embeds:</strong> Workshop recordings and event highlight videos hosted on the official IEEE ITS VIT YouTube channel are embedded via YouTube&apos;s iframe API, subject to <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google&apos;s Privacy Policy</a>.</li>
                                <li><strong>Local Video Previews:</strong> Thumbnail previews served through ImageKit CDN do not independently collect viewer data.</li>
                            </ul>

                            <h3>E. Moments Gallery &amp; Photo Consent</h3>
                            <ul>
                                <li>Event photography captured at IEEE ITS VIT workshops, hackathons, and campus events may be published in our <Link to="/moments">Moments Gallery</Link> for community and promotional purposes.</li>
                                <li>If you appear in a published photo and wish it to be removed, please email us at <a href={`mailto:${contactEmail}`}>{contactEmail}</a> with the photo link. Our web team will process your request within 48 hours.</li>
                            </ul>

                            <h3>F. Recruitment Portal</h3>
                            <ul>
                                <li><strong>Application Data:</strong> Domain preferences, aptitude test responses, written task submissions, interview evaluation notes, and final selection status.</li>
                                <li><strong>Anti-Cheating Logs:</strong> Basic session activity logs used to detect automated answer scraping or multi-window violations during timed recruitment assessments.</li>
                                <li><strong>Portfolio Links:</strong> Externally hosted resume URLs or GitHub/portfolio links submitted as part of the application.</li>
                            </ul>

                            <h3>G. Merchandise &amp; Contact</h3>
                            <ul>
                                <li><strong>Merch Reservations:</strong> Name, contact email/phone, jacket/hoodie size selection, and order reference identifiers. <em>Note: Our platform does not process, store, or handle credit/debit card numbers or online payment credentials; all reservations are settled in-person via authorized campus channels.</em></li>
                                <li><strong>Contact &amp; Suggestions:</strong> Queries, suggestions, and feedback submitted via our query forms, delivered securely to authorized chapter leadership via SMTP notifications.</li>
                            </ul>

                            <h2>3. Moments Gallery &amp; Photo Takedown Policy</h2>
                            <ul>
                                <li>Photography at IEEE ITS VIT events is conducted with the implicit understanding that photos may be published for chapter promotion, newsletters, and social media.</li>
                                <li>Any individual may request removal of their image from our gallery by contacting <a href={`mailto:${contactEmail}`}>{contactEmail}</a> within a reasonable timeframe. Requests are actioned within 48 hours during active chapter operations.</li>
                            </ul>

                            <h2>4. Technical Infrastructure &amp; Cookies</h2>
                            <p>We do not use invasive third-party marketing trackers or ad retargeting pixels. We use:</p>
                            <ul>
                                <li><strong>Strictly Necessary Cookies:</strong> Secure <code>HttpOnly</code> cookies for authenticating logged-in members and maintaining administrative session integrity.</li>
                                <li><strong>Local Storage:</strong> Used solely for client-side display preferences, such as preloader animations, dismissed announcement popups, and light/dark theme settings.</li>
                                <li><strong>Content Delivery &amp; Media CDN:</strong> Images and static assets are delivered via Cloudflare edge routing and ImageKit CDN for optimized performance and responsive display.</li>
                            </ul>

                            <h2>5. How We Protect and Retain Data</h2>
                            <p>
                                All database operations are stored in Cloudflare D1 with strict role-based access controls. Administrative permissions follow the principle of least privilege: editors manage event and blog content, while only designated root chapter administrators have system-level access. Sensitive accounts (such as protected core web team profiles) cannot be altered or removed by general administrative actions.
                            </p>
                            <p>{retentionNote}</p>

                            <h2>6. Data Sharing &amp; Third-Party Disclosure</h2>
                            <p>
                                We <strong>never sell, rent, or trade</strong> your personal data to commercial third parties. Information is disclosed only under the following limited circumstances:
                            </p>
                            <ul>
                                <li><strong>Institutional Oversight:</strong> Coordination with VIT University administrative bodies, faculty guides, and IEEE Student Branch Vellore when required for official approvals or conference proceedings (e.g. IEEE Xplore submissions for ic-ETITE).</li>
                                <li><strong>Infrastructure Service Providers:</strong> Trusted platform hosts (Vercel, Cloudflare, ImageKit) that process data strictly to deliver our website infrastructure.</li>
                                <li><strong>Legal Obligations:</strong> Compliance with applicable laws, college regulations, or university safety policies.</li>
                            </ul>

                            <h2>7. Your Rights &amp; Choices</h2>
                            <p>As a student, member, or visitor, you have full control over your information:</p>
                            <ul>
                                <li><strong>Access &amp; Review:</strong> View and update your profile details, domains, and social links at any time in the <Link to="/join">Member Portal</Link>.</li>
                                <li><strong>Unsubscribe:</strong> Unsubscribe from email updates or blog notifications by reaching out to our editorial lead.</li>
                                <li><strong>Account Deletion:</strong> Request full erasure of your account and related records by emailing our web administration team.</li>
                            </ul>

                            <h2>8. Contact &amp; Faculty Guidance</h2>
                            <p>
                                If you have questions about this Privacy Policy, your personal data, or our technical security practices, please contact us:
                            </p>
                            <ul>
                                <li><strong>Email:</strong> <a href={`mailto:${contactEmail}`}>{contactEmail}</a></li>
                                <li><strong>Faculty Coordinator:</strong> {faculty1}</li>
                                <li><strong>Faculty Coordinator:</strong> {faculty2}</li>
                                <li><strong>Chapter Office:</strong> {campusAddress}</li>
                                <li><strong>Web Team Feedback:</strong> <Link to="/suggestions">Submit a suggestion</Link> or <Link to="/contact">send a message</Link></li>
                            </ul>
                        </div>
                        )}
                    </Reveal>
                </div>
            </Section>
        </>
    )
}
