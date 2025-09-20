import Header from "../components/Header"
import Footer from "../components/Footer"

export default function AboutUs(){
    return(
        <>
        <Header />
        <main className="container py-4">
            <h1 className="pb-3 text-center">🏢 About Us</h1>
            <h4>Welcome to SocialSpot – Where People Meet, Ideas Grow, and Communities Thrive!</h4>
            <p>SocialSpot is your one-stop platform for discovering and joining exciting online and offline meetups and events from all around the world. Whether you're an introvert looking for cozy book clubs or an adventurer seeking hiking groups, SocialSpot connects people from different cities, cultures, and backgrounds with a shared passion or purpose.</p>
            <p>Our app makes it easy to browse, join, or even host events based on your interests—be it technology, wellness, arts, gaming, entrepreneurship, or casual social hangouts. With real-time updates and curated event lists, you'll never miss out on the latest happenings in your area or in global virtual spaces.</p>
            <p>No matter where you're from, SocialSpot helps you build meaningful connections, expand your network, and be part of communities that inspire and support you. It's not just an event listing—it's a space to socialize, learn, and grow together.</p>
            <p>Start exploring. Start connecting. Start your journey with SocialSpot today!</p>
        </main>
        <Footer />
        </>
    )
}