import React, {useState} from 'react'
import contactsec1 from "../../assets/hero-sections-contact/contactsectionbgc-1.png";
import loclogo from "../../assets/location-contact/logo.png";
import telephone from "../../assets/location-contact/telephone.png"
import address from "../../assets/location-contact/address.png"
import mail from "../../assets/location-contact/mail.png"
import time from "../../assets/location-contact/time.png"
import { MapPin, Clock, Phone, Mail } from "lucide-react";

const LocationsSection = () => {
     const [activeLocation, setActiveLocation] = useState("Vijayawada");

 
const locations = [
  {
    name: "Vijayawada",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d2784.4663979785387!2d80.66723107514508!3d16.499416984244267!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTbCsDI5JzU3LjkiTiA4MMKwNDAnMTEuMyJF!5e1!3m2!1sen!2sin!4v1782989381746!5m2!1sen!2sin",
    address: "D. No. 59a, 73/1-11, High School Rd, Maruti Colony, Patamata, Benz Circle, Vijayawada, Andhra Pradesh 520010.",
    start: "Mon - Sat: 08:00 AM - 08:00 PM",
    close: "Sun: 08:00 AM - 01:00 PM",
    contact: "+91 6301867331",
    alternate: "+91 6281789372",
    mail: "admin@vetdiaggenomix.com"
  },
  {
    name: "Yalamanchili",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d2784.4663979785387!2d80.66723107514508!3d16.499416984244267!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTbCsDI5JzU3LjkiTiA4MMKwNDAnMTEuMyJF!5e1!3m2!1sen!2sin!4v1782989381746!5m2!1sen!2sin",
    address: "456 NH Road, Yalamanchili, Andhra Pradesh, India",
    start: "Mon - Sat: 08:00 AM - 08:00 PM",
    close: "Sun: 08:00 AM - 01:00 PM",
    contact: "+91 6301867331",
    alternate: "+91 6281789372",
    mail: "admin@vetdiaggenomix.com"
  },
  {
    name: "Visakhapatnam",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d2784.4663979785387!2d80.66723107514508!3d16.499416984244267!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTbCsDI5JzU3LjkiTiA4MMKwNDAnMTEuMyJF!5e1!3m2!1sen!2sin!4v1782989381746!5m2!1sen!2sin",
    address: "789 Beach Road, Visakhapatnam, Andhra Pradesh, India",
    start: "Mon - Sat: 08:00 AM - 08:00 PM",
    close: "Sun: 08:00 AM - 01:00 PM",
    contact: "+91 6301867331",
    alternate: "+91 6281789372",
    mail: "admin@vetdiaggenomix.com"
  },
  {
    name: "Hyderabad",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.4847624048252!2d78.32522709999999!3d17.4364971!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93fe35730e8f%3A0x8c2f602ca8fd3f8f!2sVetDiag%20Genomix%20Pvt.%20Ltd!5e0!3m2!1sen!2sin!4v1797321625402!5m2!1sen!2sin",
    address: "NIAB Road, Wipro Circle Rd, opp. Journalist Colony Road, near Gowlidoddy, Extended, Gachibowli, Hyderabad, Telangana 500032",
    start: "Mon - Sat: 08:00 AM - 08:00 PM",
    close: "Sun: 08:00 AM - 01:00 PM",
    contact: "+91 6301867331",
    alternate: "+91 6281789372",
    mail: "admin@vetdiaggenomix.com"
  },
  {
    name: "Bengaluru",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.230573896404!2d77.6432452!3d13.0209837!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae17dc7c1c3cd7%3A0x22a80a20a6cbff37!2sVetdiag%20Genomix%20Pvt.Ltd!5e0!3m2!1sen!2sin!4v1797321691012!5m2!1sen!2sin",
    address: "88254-HRBR LAYOUT IIND BLOCK BANASAWADI 5DM/304/A, Bengaluru, Karnataka 560043",
    start: "Mon - Sat: 08:00 AM - 08:00 PM",
    close: "Sun: 08:00 AM - 01:00 PM",
    contact: "+91 6301867331",
    alternate: "+91 6281789372",
    mail: "admin@vetdiaggenomix.com"
  }
];

  const activeData = locations.find((loc) => loc.name === activeLocation);
  return (
    <section
  className="relative w-full h-auto bg-cover bg-center py-10"
  style={{ backgroundImage: `url(${contactsec1})` }}
>
  <div className="relative max-w-7xl mx-auto px-4">
    <div className="text-center mb-5">
      <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-2">
        <span className="text-[#b50b0b]">Our</span> Locations
      </h1>
      <p className="text-base md:text-xl mt-2">
        Visit any of our conveniently located branches in India
      </p>
    </div>

    {/* Tabs */}
    <div className="flex justify-center">
      <ul className="inline-flex bg-[#f5f3f7] rounded-md mb-6">
        {locations.map((loc, index) => (
          <li
            key={loc.name}
            className={`cursor-pointer px-1 md:px-4 py-2 relative ${
              activeLocation === loc.name
                ? "bg-[#b50b0b] text-white"
                : "bg-[#f5f3f7] text-black"
            } ${
              index !== locations.length - 1
                ? "after:content-[''] after:absolute after:right-0 after:top-1/4 after:h-1/2 after:w-[1px] after:bg-[#e6e4e8]"
                : ""
            } rounded-md`}
            onClick={() => setActiveLocation(loc.name)}
          >
            {loc.name}
          </li>
        ))}
      </ul>
    </div>

  <div className="max-w-7xl mx-auto md:px-30 py-4">
  {/* Inner Card Container */}
  <div className="bg-[#f8f8f8] p-2 lg:p-6 rounded-lg flex flex-col lg:flex-row gap-6 items-stretch justify-center border border-[#C0C0C0]">
    
    {/* Google Map */}
    <div className="lg:w-1/2 w-full  mx-h-[550px] md:h-[480px] rounded-lg overflow-hidden shadow-lg border border-[#babfc4]">
      <iframe
        title={activeData.name}
        src={activeData.mapEmbed}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>

    {/* Address Card */}
    <div className="lg:w-1/2 w-full mx-h-[550px] md:mx-h-[480px] bg-white p-6 rounded-lg shadow-lg flex flex-col justify-start border border-[#babfc4]">
      <img src={loclogo} alt="" className="w-[220px] mb-2" />
      <h2 className="text-xl md:text-2xl font-bold mb-5">
        {activeData.name} 
      </h2>

      <div className="flex flex-col gap-4">
  <div className="flex  items-start gap-3">
    
    <MapPin className="text-[#b50b0b]" size={20} />
    <p className="break-words">{activeData.address}</p>
  </div>
  <hr className="border-0 h-[1px] bg-[#e5e5e5]"/>
  
  <div className="flex flex-wrap items-start gap-3">
    <Clock className="text-[#b50b0b] mt-1" size={20} />
    <div className="break-words">
      <p>{activeData.start}</p>
      <p>{activeData.close}</p>
    </div>
  </div>
  <hr className="border-0 h-[1px] bg-[#e5e5e5]"/>

  <div className="flex flex-wrap items-start gap-3">
    <Phone className="text-[#b50b0b] mt-1" size={20} />
    <div className="break-words">
      <p>{activeData.contact}</p>
      <p>{activeData.alternate}</p>
    </div>
  </div>
  <hr className="border-0 h-[1px] bg-[#e5e5e5]"/>

  <div className="flex flex-wrap items-start gap-3">
    <Mail className="text-[#b50b0b] mt-0.5" size={20} />
    <p className="break-words">{activeData.mail}</p>
  </div>
</div>
    </div>

  </div>
</div>
  </div>
</section>
  )
}

export default LocationsSection
