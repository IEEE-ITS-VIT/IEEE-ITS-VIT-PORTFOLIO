import { Link } from 'react-router-dom'
import { useSite } from '../context/SiteContext'
import { sanitizeHtml } from '../lib/safe'
import PageHeader from '../components/PageHeader'
import Seo from '../components/Seo'
import Section from '../components/Section'
import { Reveal } from '../components/Reveal'

export default function TermsConditions() {
    const { settings } = useSite()
    const cfg = settings.terms || {}

    const lastUpdated   = cfg.lastUpdated     || 'November 29, 2026'
    const contactEmail  = cfg.contactEmail    || 'ieeeits@vit.ac.in'
    const faculty1      = cfg.faculty1        || 'Prof. John Singh K, Dept. of CSE, VIT Vellore'
    const faculty2      = cfg.faculty2        || 'Dr. Raghavan R, SCORE, VIT Vellore'
    const campusAddress = cfg.campusAddress   || 'SCORE, Vellore Institute of Technology, Katpadi, Vellore, Tamil Nadu – 632014, India'
    const bodyHtml      = cfg.bodyHtml

    return (
        <>
            <Seo
                title="Terms & Conditions"
                description="Terms and Conditions for IEEE Information Theory Society - Student Branch Chapter, VIT Vellore. Guidelines governing our website, blogs, vlogs, events, hackathons, and recruitment."
            />
            <PageHeader
                page="terms"
                title="Terms & Conditions"
                overline="Legal & Compliance"
                subtitle="Guidelines and terms governing your use of IEEE ITS - VIT Chapter services, portals, and media."
                wide
            />

            <Section id="terms.main" className="section" style={{ borderTop: 0 }}>
                <div className="wrap" style={{ maxWidth: 840 }}>
                    <Reveal>
                        {bodyHtml ? (
                            <div className="prose" style={{ maxWidth: '100%' }} dangerouslySetInnerHTML={{ __html: sanitizeHtml(bodyHtml) }} />
                        ) : (
                            <div className="prose" style={{ maxWidth: '100%' }}>
                                <p className="lead" style={{ marginTop: 0 }}>
                                    Welcome to the official digital platform of the <strong>IEEE Information Theory Society – Student Branch Chapter, VIT Vellore</strong> (&quot;IEEE ITS VIT&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;the Chapter&quot;). By accessing or using our website (<Link to="/">ieee-its-vit.vercel.app</Link>), our Knowledge Hub (Blogs), video channels (Vlogs), event portals, recruitment applications, and interactive tools, you agree to comply with and be bound by these Terms and Conditions (&quot;Terms&quot;).
                                </p>

                                <div className="notice" style={{ margin: '2em 0', borderLeft: '3px solid var(--accent)', background: 'var(--surface-2)', padding: '16px 20px', borderRadius: 'var(--radius-sm)' }}>
                                    <p style={{ margin: 0, fontSize: '0.95rem', color: 'var(--text)' }}>
                                        <strong>Last Updated:</strong> {lastUpdated} · Please read these terms carefully. If you do not agree with any part of these terms, please discontinue use of our platforms.
                                    </p>
                                </div>

                            <h2>1. Nature of the Chapter</h2>
                            <p>
                                IEEE ITS VIT is a recognized academic and technical student organization established under the School of Computer Science and Engineering (SCORE) at Vellore Institute of Technology (VIT), Vellore, India, affiliated with the global IEEE Information Theory Society. Our digital platforms are operated by the student Web Team under faculty guidance to advance knowledge in information theory, coding, computing, and professional development.
                            </p>

                            <h2>2. Intellectual Property & Content Use</h2>

                            <h3>A. Chapter Trademarks & Branding</h3>
                            <p>
                                The names &quot;IEEE&quot;, &quot;Institute of Electrical and Electronics Engineers&quot;, and the IEEE emblem are registered trademarks of the IEEE. The IEEE Information Theory Society logo and name are used under official student branch charter guidelines. Content specific to the chapter&apos;s activities, website code, UI designs, and digital assets are managed by the IEEE ITS VIT Web Team.
                            </p>

                            <h3>B. Blogs & Technical Articles</h3>
                            <p>
                                Articles published on our <Link to="/blogs">Knowledge Hub</Link> represent the research, analysis, and views of their respective authors and the chapter content team:
                            </p>
                            <ul>
                                <li><strong>Educational Use:</strong> All articles (such as incident analysis, digital policy commentary, and technical tutorials) are provided freely for non-commercial educational study, research, and technical awareness.</li>
                                <li><strong>Attribution Required:</strong> You may quote or reference excerpts provided that clear credit is given to the author and a direct canonical link is provided to the original article on <code>ieee-its-vit.vercel.app/blogs</code>.</li>
                                <li><strong>Disclaimer:</strong> Technical analysis published on our blog is compiled from publicly available disclosures, verified industry reporting, and academic research. It is provided for educational discussion and does not constitute formal corporate or legal counsel.</li>
                            </ul>

                            <h3>C. Vlogs & Multimedia Content</h3>
                            <p>
                                Videos embedded on our <Link to="/vlogs">Vlogs</Link> section are produced by chapter members or hosted on our official YouTube channel. You may view and share these videos for personal learning; reproducing, redistributing, or monetizing our recordings without explicit written chapter consent is strictly prohibited.
                            </p>

                            <h2>3. Account Registration & User Conduct</h2>
                            <p>When you create an account or access authenticated features, you agree to:</p>
                            <ul>
                                <li><strong>Accurate Details:</strong> Provide truthful and accurate information, including your full name, valid email address, and official VIT registration number where applicable.</li>
                                <li><strong>Credential Confidentiality:</strong> Maintain the security of your account credentials. You are responsible for all activities that occur under your session.</li>
                                <li><strong>Respectful Conduct:</strong> Comply with the <a href="https://www.ieee.org/about/corporate/governance/p7-8.html" target="_blank" rel="noopener noreferrer">IEEE Code of Ethics</a> and the VIT Student Code of Conduct in all interactions, suggestions, queries, and team portals.</li>
                                <li><strong>No System Abuse:</strong> Do not attempt to bypass access controls, probe undocumented backend APIs, execute denial-of-service attempts, inject malicious payloads, or extract private student directory data.</li>
                            </ul>

                            <h2>4. Event Portals, Competitions & Hackathons</h2>
                            <p>
                                Our platforms host registrations and evaluation portals for flagship events, including <strong>ic-ETITE</strong>, <strong>Quanta</strong>, the <strong>BOLT Hackathon</strong>, and hands-on workshops:
                            </p>
                            <ul>
                                <li><strong>Team Integrity:</strong> Team leads are responsible for sharing join codes solely with genuine team members. Impersonation or unauthorized team roster alterations will result in immediate disqualification.</li>
                                <li><strong>Originality & Fair Play:</strong> All code, designs, and slide decks submitted to hackathon evaluation portals must be the original work of the registered team, produced within the contest timeline. Plagiarism, undisclosed third-party intellectual property, or fraudulent submissions are grounds for immediate expulsion from the competition.</li>
                                <li><strong>Judging Decisions:</strong> Rubric scoring, round evaluations, and winner selections conducted by our panel of faculty, industry mentors, and student judges are final and binding.</li>
                                <li><strong>Certificates:</strong> Digital participation, finalist, and merit certificates are issued strictly to participants who fulfill the minimum attendance and submission criteria verified by event coordinators.</li>
                            </ul>

                            <h2>5. Chapter Recruitment & Domain Assessments</h2>
                            <p>
                                During recruitment cycles, prospective members submit applications and take domain aptitude tests through our <Link to="/recruitment">Recruitment Portal</Link>:
                            </p>
                            <ul>
                                <li>Applications must represent the candidate&apos;s own independent effort, portfolio, and experience.</li>
                                <li>Cheating, automated answer scraping, or multi-accounting during recruitment tests violates our academic integrity rules and disqualifies the candidate across all domains.</li>
                                <li>Final selection decisions are based on objective assessment scores, interview rounds, and domain fit as evaluated by the Chapter Executive Board and Faculty Advisors.</li>
                            </ul>

                            <h2>6. Merchandise Booking & Interactive Games</h2>
                            <ul>
                                <li><strong>Merchandise Reservations:</strong> Chapter apparel (e.g., jackets, hoodies) showcased in our <Link to="/merch">Merch Store</Link> is available for student reservation bookings. Reservations are fulfilled subject to stock availability and verification at campus distribution stalls. No payments are processed online through this website.</li>
                                <li><strong>Interactive Mini-Games:</strong> Games and tech challenges in our <Link to="/games">Chill Zone</Link> are provided for leisure and student engagement. Scripted score manipulation or bot automation is prohibited.</li>
                            </ul>

                            <h2>7. Third-Party Links & Services</h2>
                            <p>
                                Our website contains links to external platforms, including IEEE Xplore, Google Scholar, GitHub repositories, YouTube, conference websites (such as the ic-ETITE conference portal), and social channels. We do not control or endorse the content, terms, or privacy policies of external third-party websites and are not liable for interactions conducted on those platforms.
                            </p>

                            <h2>8. Disclaimers & Limitation of Liability</h2>
                            <p>
                                The website, content, and portals are provided on an <strong>&quot;as is&quot; and &quot;as available&quot;</strong> basis without warranties of any kind, either express or implied. While the IEEE ITS VIT Web Team strives for 99.9% uptime and reliable performance, we do not warrant that the website will be error-free, uninterrupted, or immune to unexpected service outages.
                            </p>
                            <p>
                                To the maximum extent permitted by applicable institutional guidelines, IEEE ITS VIT, its student leaders, faculty coordinators, and VIT University shall not be held liable for any direct, indirect, or incidental damages resulting from the use or inability to use the platform.
                            </p>

                            <h2>9. Amendments & Policy Updates</h2>
                            <p>
                                We may revise these Terms and Conditions periodically to reflect new chapter initiatives, regulatory updates, or feature additions. Material revisions will be reflected on this page with an updated &quot;Last Updated&quot; date. Continued use of the platform after modifications constitutes acceptance of the revised terms.
                            </p>

                            <h2>10. Governing Authority & Inquiries</h2>
                            <p>
                                These Terms are governed by and construed in accordance with the regulations of <strong>Vellore Institute of Technology, Vellore</strong> and applicable state and national laws.
                            </p>
                            <p>For questions, clarifications, or compliance notices regarding these Terms, please reach out to:</p>
                            <ul>
                                <li><strong>Email:</strong> <a href={`mailto:${contactEmail}`}>{contactEmail}</a></li>
                                <li><strong>Faculty Coordinator:</strong> {faculty1}</li>
                                <li><strong>Faculty Coordinator:</strong> {faculty2}</li>
                                <li><strong>Campus Address:</strong> {campusAddress}</li>
                                <li><strong>Direct Inquiries:</strong> <Link to="/contact">Contact Page</Link> · <Link to="/suggestions">Feedback Form</Link></li>
                            </ul>
                        </div>
                        )}
                    </Reveal>
                </div>
            </Section>
        </>
    )
}
