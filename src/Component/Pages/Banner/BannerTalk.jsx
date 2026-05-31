
const BannerTalk = () => {
    return (
        <div>
            <div>
                <h1 className="text-4xl font-semibold text-center text-green-500">
                    We Make Sure Your Parcel Arrives <br />
                     On Time – No Fuss.
                </h1>
                <p className="text-xl mt-2 mb-2  font-normal text-center ">Enjoy fast, reliable parcel delivery with real-time tracking and zero hassle. <br />
                 From personal packages to business shipments — we deliver on time, every time.</p>
                 <div className="flex flex-row justify-center gap-5 mt-3 mb-5">
                    <button className="btn w-40 text-md bg-[#caeb66]">Track Your Parcel</button>
                    <button className="btn w-40 text-md">Be A Rider</button>
                 </div>
            </div>
        </div>
    );
};

export default BannerTalk;