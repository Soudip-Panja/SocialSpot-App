import { useState } from "react";
import { Link } from "react-router-dom";
import useFetch from "./useFetch";
import Header from "./components/Header";
import Footer from "./components/Footer";

export default function App() {
  const { data, loading, error } = useFetch("https://social-spot-apis.vercel.app/events");
  const [searchText, setSearchText] = useState("");
  const [eventType, setEventType] = useState("");

  const filteredEvents = data?.filter((event) => {
    const lowerSearch = searchText.toLowerCase();
    const matchesName = event.eventName.toLowerCase().includes(lowerSearch);
    const matchesTags = event.eventTags?.toLowerCase().includes(lowerSearch);
    const matchesSearch = matchesName || matchesTags;

    const matchesType =
      eventType === "" ||
      (eventType === "Online Event" && event.eventMode.includes("Online")) ||
      (eventType === "Offline Event" && event.eventMode.includes("Offline")) ||
      eventType === "All Event";

    return matchesSearch && matchesType;
  });

  return (
    <>
      <Header />
      <main className="container py-4">
        {loading && <p>loading....</p>}
        {error && <p>error.....</p>}

        <div className="d-flex justify-content-between align-items-center pb-4">
          <h1 className="m-0">Meetup Events</h1>

          <div className="d-flex align-items-center ms-auto">
            <div className="input-group">
              <button className="btn btn-primary">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-search" viewBox="0 0 16 16">
                  <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0"/>
                </svg>
              </button>
              <input
                className="form-control w-auto"
                style={{ maxWidth: "200px" }}
                placeholder="Search by title and tag..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
              />
            </div>
          </div>

          <select
            className="form-select w-auto"
            style={{ maxWidth: "200px", marginLeft: "5px" }}
            value={eventType}
            onChange={(e) => setEventType(e.target.value)}
          >
            <option value="" disabled>Select Event Type</option>
            <option>All Event</option>
            <option>Online Event</option>
            <option>Offline Event</option>
          </select>
        </div>

        {filteredEvents && filteredEvents.length > 0 && (
          <div className="row g-5">
            {filteredEvents.map((event) => (
              <div className="col-md-4" key={event._id}>
                <Link to={`/event/${event._id}`} className="text-decoration-none">
                  <div className="card shadow-sm position-relative">
                    <span className="position-absolute top-0 start-0 bg-white py-1 px-2 m-3 rounded fw-bold">
                      {event.eventMode.includes("Online") ? (
                        <p className="mb-0 d-flex align-items-center gap-2">
                          Online Event
                          <span style={{ width: "0.7rem", height: "0.7rem" }} className="spinner-grow text-success"></span>
                        </p>
                      ) : (
                        <p className="mb-0 d-flex align-items-center gap-2">
                          Offline Event
                          <span style={{ width: "0.7rem", height: "0.7rem" }} className="spinner-grow text-danger"></span>
                        </p>
                      )}
                    </span>
                    <img
                      className="card-img-top img-fluid"
                      src={event.eventPosterUrl}
                      alt="eventCoverImage"
                      style={{ height: "250px", objectFit: "cover" }}
                    />
                    <div className="card-body">
                      <small className="text-muted d-block mb-2">
                        {event.startDate} • {event.startTime} IST
                      </small>
                      <h4 className="card-title fw-bold">{event.eventName}</h4>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}