import Header from "../components/Header";
import Footer from "../components/Footer";
import  useFetch  from "../useFetch";
import { useParams } from "react-router-dom";

export default function EventDetails(){
  const { eventId } = useParams();
  const { data, loading, error } = useFetch(`https://social-spot-apis.vercel.app/events/${eventId}`);
  console.log(data)
  return(
    <>
    <Header />
    <main className="container py-4 pb-5">
      {loading && <p>Loading.....</p>}
      {error && <p>Error loading user data.....</p>}
      {data && (
        <>
        <h1>{data.eventName}</h1>
        <div className="row">

          <div className="col-md-8">
            <div style={{width: "700px"}} >
            <p>Hosted By: <br/> <strong>{data.hostName}</strong></p>
            <img className="img-fluid" src={data.eventPosterUrl} alt="Event Poster" style={{borderRadius: "10px", height: "400px", width: "700px", objectFit: "cover"}} />
            <br />
            <br />
            <h3><strong>Details:</strong></h3>
            <p>{data.details}</p>
            <h3><strong>Additional Information:</strong></h3>
            <p><strong>Dress Code:</strong> {data.dressCode} <br /><strong>Age Restrictions:</strong> {data.ageLimit}</p>
            <h3><strong>Event Tags:</strong></h3>
            {data.eventTags.split(',').map(tag => (<span key={tag.trim()} className="badge bg-danger me-2">{tag.trim()}</span>))}
            </div>
          </div>

          <div className="col-md-4">
            <div className="card">
              <div className="card-body">

                <div className="row">
                  <div className="col-md-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-alarm" viewBox="0 0 16 16"><path d="M8.5 5.5a.5.5 0 0 0-1 0v3.362l-1.429 2.38a.5.5 0 1 0 .858.515l1.5-2.5A.5.5 0 0 0 8.5 9z"/>
                    <path d="M6.5 0a.5.5 0 0 0 0 1H7v1.07a7.001 7.001 0 0 0-3.273 12.474l-.602.602a.5.5 0 0 0 .707.708l.746-.746A6.97 6.97 0 0 0 8 16a6.97 6.97 0 0 0 3.422-.892l.746.746a.5.5 0 0 0 .707-.708l-.601-.602A7.001 7.001 0 0 0 9 2.07V1h.5a.5.5 0 0 0 0-1zm1.038 3.018a6 6 0 0 1 .924 0 6 6 0 1 1-.924 0M0 3.5c0 .753.333 1.429.86 1.887A8.04 8.04 0 0 1 4.387 1.86 2.5 2.5 0 0 0 0 3.5M13.5 1c-.753 0-1.429.333-1.887.86a8.04 8.04 0 0 1 3.527 3.527A2.5 2.5 0 0 0 13.5 1"/></svg>
                  </div>
                  <div className="col-md-11">
                    <p>
                      <strong>Date & Time:</strong><br/>
                      {data.startDate} at {data.startTime} to <br />{data.endDate} at {data.endTime}
                    </p>
                  </div>


                  <div className="col-md-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pin-map-fill" viewBox="0 0 16 16"><path fill-rule="evenodd" d="M3.1 11.2a.5.5 0 0 1 .4-.2H6a.5.5 0 0 1 0 1H3.75L1.5 15h13l-2.25-3H10a.5.5 0 0 1 0-1h2.5a.5.5 0 0 1 .4.2l3 4a.5.5 0 0 1-.4.8H.5a.5.5 0 0 1-.4-.8z"/><path fill-rule="evenodd" d="M4 4a4 4 0 1 1 4.5 3.969V13.5a.5.5 0 0 1-1 0V7.97A4 4 0 0 1 4 3.999z"/></svg>
                  </div>
                  <div className="col-md-11">
                    <p>
                      <strong>Location:</strong><br />
                      {[data.address.place, data.address.city, data.address.state, data.address.zipCode].filter(Boolean).join(", ")}
                    </p>
                </div>


                <div className="col-md-1">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-currency-rupee" viewBox="0 0 16 16"><path d="M4 3.06h2.726c1.22 0 2.12.575 2.325 1.724H4v1.051h5.051C8.855 7.001 8 7.558 6.788 7.558H4v1.317L8.437 14h2.11L6.095 8.884h.855c2.316-.018 3.465-1.476 3.688-3.049H12V4.784h-1.345c-.08-.778-.357-1.335-.793-1.732H12V2H4z"/></svg>
                </div>
                <div className="col-md-11">
                  <p><strong>Ticket Price: </strong>{data.ticketPrice}</p>
                </div> 
                </div>
              </div>
            </div>

            <div className="mt-4">
              <h3><strong>Speakers: ({data.speaker.length})</strong></h3>
              <div className="d-flex flex-wrap gap-3">{data.speaker.map((spk, index) => (
                <div key={index} className="card text-center" 
                style={{ width: "200px",
                         height: "200px",
                         borderRadius: "12px",
                         padding: "15px", 
                         display: "flex",
                         flexDirection: "column",
                         alignItems: "center",
                         justifyContent: "flex-start",
                      }}>
                <img src={spk.speakerImage} alt={spk.speakerName}
                style={{ borderRadius: "50%",
                         height: "100px",
                         width: "100px",
                         objectFit: "cover",
                         objectPosition: "top",
                         marginBottom: "10px",
               }}/>
              <h5 className="mb-1">{spk.speakerName}</h5>
              <p className="text-muted small">{spk.speakerDesignation}</p>
             </div>
            ))}
            </div>
            <div className="text-center my-5">
              <button style={{ backgroundColor: "#E4635E", border: "none", color: "white", width: "200px", height: "50px", borderRadius: "10px" }}><strong>RSVP</strong></button>
            </div>
            </div>
          </div>
        </div>
        </>
      )}
    </main>
    <Footer />
    </>
  )
}