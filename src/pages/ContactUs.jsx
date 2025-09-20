import Header from "../components/Header"
import Footer from "../components/Footer"

export default function ContactUs(){
    return(
        <>
        <Header />
        <main className="container py-4">
            <h1 className="pb-3 text-center">📬 Contact Us</h1>
            <p>We’d love to hear from you!</p>
            <p>Whether you have a question about an event, want to give feedback, report an issue, or just want to say hello — the SocialSpot team is here to help. Your thoughts and suggestions help us make SocialSpot better for everyone.</p><br />

            <h4>🧭 General Inquiries</h4>
            <p>Have questions about how SocialSpot works or need help navigating the platform? <br />👉 Email us at support@socialspot.com</p><br />

            <h4>🎉 Hosting or Listing Events</h4>
            <p>Want to host your own event or meetup—online or offline—through SocialSpot? <br />👉 Reach out at events@socialspot.com</p><br />

            <h4>🛠️  Technical Support</h4>
            <p>Facing a bug or experiencing trouble with the app? <br />👉 Let us know at tech@socialspot.com</p><br />

            <h4>📍  Our Office</h4>
            <p>SocialSpot HQ <br />123 Connect Lane, <br />Barrackpore, Kolkata – 700120, India</p><br />
        </main>
        <Footer />
        </>
    )
}