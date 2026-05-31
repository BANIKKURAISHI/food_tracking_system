import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useLoaderData } from "react-router";
import { useRef } from "react";
const Coverage = () => {
  const position = [23.8103, 90.4125];
  const serviceCenters = useLoaderData();
  const mapRef = useRef(null);
  const searchButton = (e) => {
    e.preventDefault();
    const location = e.target.location.value;

    const district = serviceCenters.find((c) =>
      c.district.toLowerCase().includes(location.toLowerCase()),
    );
    if (district) {
      const cood = [district.latitude, district.longitude];
      console.log(district, cood);
      mapRef.current.flyTo(cood, 14);
    }
  };
  return (
<div className="bg-gradient-to-b from-white to-slate-100 py-16 rounded-3xl shadow-sm">
  {/* Header Section */}
  <div className="max-w-7xl mx-auto px-6 mb-10">
    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
      <div>
        <p className="text-orange-500 font-semibold uppercase tracking-widest mb-2">
          Nationwide Coverage
        </p>

        <h1 className="text-4xl md:text-5xl font-bold text-slate-800 leading-tight">
          We Are Available in All 64 Districts
        </h1>

        <p className="text-slate-500 mt-4 max-w-2xl text-lg">
          Locate your nearest service center quickly and explore our delivery coverage across Bangladesh.
        </p>
      </div>

      {/* Stats Card */}
      <div className="bg-white shadow-xl rounded-3xl px-8 py-6 border border-slate-200 min-w-[260px]">
        <h2 className="text-5xl font-bold text-orange-500">64+</h2>
        <p className="text-slate-500 mt-2">Active Service Centers</p>
      </div>
    </div>
  </div>

  {/* Search Section */}
  <div className="max-w-7xl mx-auto px-6 mb-10">
    <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-5 flex flex-col lg:flex-row gap-5 items-center justify-between">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">
          Locate the Closest Service Center Near You
        </h2>

        <p className="text-slate-500 mt-1">
          Search by district or service area.
        </p>
      </div>

      <form onSubmit={searchButton} className="w-full lg:w-auto">
        <div className="flex items-center gap-3 bg-slate-100 rounded-2xl px-4 py-3 w-full lg:w-[450px]">
          <svg
            className="w-6 h-6 text-slate-400"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>

          <input
            type="search"
            name="location"
            placeholder="Search district or area"
            className="bg-transparent outline-none w-full text-slate-700"
          />

          <button
            type="submit"
            className="bg-orange-500 hover:bg-orange-600 transition-all duration-300 text-white px-6 py-2 rounded-xl font-semibold"
          >
            Search
          </button>
        </div>
      </form>
    </div>
  </div>

  {/* Quick Features */}
  <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
    <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-200">
      <h3 className="text-xl font-bold text-slate-800 mb-2">Fast Delivery</h3>
      <p className="text-slate-500">
        Nationwide delivery with secure and fast transportation.
      </p>
    </div>

    <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-200">
      <h3 className="text-xl font-bold text-slate-800 mb-2">24/7 Support</h3>
      <p className="text-slate-500">
        Our customer support team is always ready to help.
      </p>
    </div>

    <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-200">
      <h3 className="text-xl font-bold text-slate-800 mb-2">Live Tracking</h3>
      <p className="text-slate-500">
        Track parcels and monitor delivery progress in real-time.
      </p>
    </div>
  </div>

  {/* Map Section */}
  <div className="max-w-7xl mx-auto px-6">
    <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-2xl">
      <MapContainer
        className="h-[700px] w-full z-0"
        ref={mapRef}
        center={position}
        zoom={7}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {serviceCenters.map((center) => (
          <Marker
            key={center.city}
            position={[center.latitude, center.longitude]}
          >
            <Popup>
              <div className="space-y-2">
                <h2 className="font-bold text-lg text-orange-500">
                  {center.district}
                </h2>

                <p>
                  <span className="font-semibold">Covered Areas:</span>
                  <br />
                  {center.covered_area.join(", ")}
                </p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  </div>
</div>



    )
  
};

export default Coverage;
