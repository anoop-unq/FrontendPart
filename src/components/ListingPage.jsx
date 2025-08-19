import React, { useState } from 'react';

const ListingPage = () => {
  const [showAllDescription, setShowAllDescription] = useState(false);
  const [showAllAmenities, setShowAllAmenities] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [showAllPhotos, setShowAllPhotos] = useState(false);

  // Sample data
  const listingData = {
    title: "The Bulbul Theory - Tropical Designer Stay",
    location: "Entire rental unit in Gurugram, India",
    guests: "2 guests",
    bedrooms: "1 bedroom",
    beds: "1 bed",
    bathrooms: "1 bathroom",
    rating: 4.89,
    reviews: 32,
    price: 7064,
    days: 7,
    images: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      "https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
    ],
    highlights: [
      { icon: "key", text: "Self check-in" },
      { icon: "car", text: "Free parking" },
      { icon: "utensils", text: "Full kitchen" },
      { icon: "wifi", text: "Fast wifi" }
    ],
    description: "A house contains this institution, where you're headed to guests, breathe deeply, and enjoy the living. There are bigger church parks, but it is great to study you, to be perfect into activities, how you want to go to school, where together that clothes only, and rest without money. Whether you stay live, might all equally may be space after you pick up a callerous to carry home...",
    amenities: [
      "Wifi",
      "TV",
      "Kitchen",
      "Air conditioning",
      "Heating",
      "Washer",
      "Dryer",
      "Free parking",
      "Dedicated workspace",
      "Pool",
      "Hot tub",
      "Patio",
      "BBQ grill",
      "Outdoor dining area"
    ]
  };

  const getIconComponent = (iconName) => {
    switch(iconName) {
      case "key":
        return <i className="fas fa-key text-gray-600 mr-3 w-5"></i>;
      case "car":
        return <i className="fas fa-car text-gray-600 mr-3 w-5"></i>;
      case "utensils":
        return <i className="fas fa-utensils text-gray-600 mr-3 w-5"></i>;
      case "wifi":
        return <i className="fas fa-wifi text-gray-600 mr-3 w-5"></i>;
      default:
        return <i className="fas fa-check text-gray-600 mr-3 w-5"></i>;
    }
  };

  // Function to handle image click for lightbox view
  const handleImageClick = (index) => {
    setActiveImage(index);
    setShowAllPhotos(true);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="text-red-500 text-2xl font-bold">airbnb</div>
            </div>
            
            <div className="hidden md:flex items-center space-x-4">
              <button className="px-4 py-2 rounded-full hover:bg-gray-100 font-medium transition-colors">Become a Host</button>
              <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
                <i className="fas fa-globe text-gray-600"></i>
              </button>
              <button className="flex items-center space-x-2 border border-gray-300 rounded-full p-2 hover:shadow-md transition-shadow">
                <i className="fas fa-bars text-gray-600 ml-1"></i>
                <div className="bg-gray-500 text-white rounded-full p-1 w-6 h-6 flex items-center justify-center">
                  <i className="fas fa-user text-xs"></i>
                </div>
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button className="flex items-center space-x-2 border border-gray-300 rounded-full p-2 hover:shadow-md transition-shadow">
                <i className="fas fa-bars text-gray-600 ml-1"></i>
                <div className="bg-gray-500 text-white rounded-full p-1 w-6 h-6 flex items-center justify-center">
                  <i className="fas fa-user text-xs"></i>
                </div>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <header className="mb-6">
          <h1 className="text-2xl md:text-3xl font-semibold">{listingData.title}</h1>
          <div className="flex flex-wrap items-center text-gray-600 mt-1">
            <span className="flex items-center mr-4">
              <i className="fas fa-star text-red-500 mr-1"></i>
              {listingData.rating} · {listingData.reviews} reviews
            </span>
            <span className="mr-4">{listingData.location}</span>
            <span className="flex items-center">
              <i className="fas fa-medal text-red-500 mr-1"></i>
              Superhost
            </span>
          </div>
        </header>

        {/* Image Gallery */}
        <div className="grid grid-cols-4 grid-rows-2 gap-2 h-60 md:h-80 lg:h-96 mb-8 rounded-xl overflow-hidden">
          <div 
            className="col-span-2 row-span-2 relative group cursor-pointer"
            onClick={() => handleImageClick(0)}
          >
            <img 
              src={listingData.images[0]} 
              alt="Living room" 
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
          </div>
          <div 
            className="col-span-1 row-span-1 relative group cursor-pointer"
            onClick={() => handleImageClick(1)}
          >
            <img 
              src={listingData.images[1]} 
              alt="Kitchen" 
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
          </div>
          <div 
            className="col-span-1 row-span-1 relative group cursor-pointer"
            onClick={() => handleImageClick(2)}
          >
            <img 
              src={listingData.images[2]} 
              alt="Bedroom" 
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
          </div>
          <div 
            className="col-span-1 row-span-1 relative group cursor-pointer"
            onClick={() => handleImageClick(3)}
          >
            <img 
              src={listingData.images[3]} 
              alt="Bathroom" 
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
          </div>
          <div 
            className="col-span-1 row-span-1 relative group cursor-pointer"
            onClick={() => handleImageClick(4)}
          >
            <img 
              src={listingData.images[4]} 
              alt="Outdoor" 
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
            <button 
              className="absolute bottom-2 right-2 md:bottom-4 md:right-4 bg-white px-3 py-1 md:px-4 md:py-2 rounded-lg font-medium text-sm md:text-base hover:bg-gray-100 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                setShowAllPhotos(true);
                setActiveImage(0);
              }}
            >
              Show all photos
            </button>
          </div>
        </div>

        {/* Photo Modal */}
        {showAllPhotos && (
          <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center">
            <div className="relative max-w-6xl w-full h-full md:h-auto">
              <button 
                className="absolute top-4 right-4 text-white text-2xl z-10 bg-black bg-opacity-50 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-75 transition-colors"
                onClick={() => setShowAllPhotos(false)}
              >
                &times;
              </button>
              
              <div className="h-screen md:h-auto md:max-h-screen flex items-center justify-center p-4">
                <img 
                  src={listingData.images[activeImage]} 
                  alt={`Photo ${activeImage + 1}`}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              
              <div className="absolute bottom-4 left-0 right-0 flex justify-center">
                <div className="flex space-x-2 overflow-x-auto py-2 px-4 bg-black bg-opacity-50 rounded-full">
                  {listingData.images.map((img, index) => (
                    <div 
                      key={index}
                      className={`w-16 h-16 rounded-md overflow-hidden cursor-pointer border-2 ${activeImage === index ? 'border-white' : 'border-transparent'}`}
                      onClick={() => setActiveImage(index)}
                    >
                      <img 
                        src={img} 
                        alt={`Thumbnail ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
              
              {activeImage > 0 && (
                <button 
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white text-2xl bg-black bg-opacity-50 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-75 transition-colors"
                  onClick={() => setActiveImage(activeImage - 1)}
                >
                  &lt;
                </button>
              )}
              
              {activeImage < listingData.images.length - 1 && (
                <button 
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white text-2xl bg-black bg-opacity-50 rounded-full w-10 h-10 flex items-center justify-center hover:bg-opacity-75 transition-colors"
                  onClick={() => setActiveImage(activeImage + 1)}
                >
                  &gt;
                </button>
              )}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Listing Details */}
          <div className="lg:col-span-2">
            {/* Listing Overview */}
            <div className="border-b border-gray-200 pb-8 mb-8">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-semibold mb-2">{listingData.title}</h2>
                  <div className="flex flex-wrap gap-4 text-gray-600">
                    <span>{listingData.guests}</span>
                    <span>{listingData.bedrooms}</span>
                    <span>{listingData.beds}</span>
                    <span>{listingData.bathrooms}</span>
                  </div>
                </div>
                <div className="hidden md:block">
                  <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition-colors cursor-pointer">
                    <i className="fas fa-heart text-gray-600"></i>
                  </div>
                </div>
              </div>
            </div>

            {/* Highlights */}
            <div className="border-b border-gray-200 pb-8 mb-8">
              <div className="flex items-center mb-4">
                <i className="fas fa-medal text-2xl text-red-500 mr-3"></i>
                <h3 className="text-xl font-semibold">Stay with a Superhost</h3>
              </div>
              <p className="text-gray-600">Superhosts are experienced, highly rated hosts who are committed to providing great stays for guests.</p>
              
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                {listingData.highlights.map((highlight, index) => (
                  <div key={index} className="flex items-center hover:bg-gray-50 p-2 rounded-lg transition-colors">
                    {getIconComponent(highlight.icon)}
                    <span>{highlight.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Description */}
            <div className="border-b border-gray-200 pb-8 mb-8">
              <h3 className="text-xl font-semibold mb-4">About this place</h3>
              <p className="text-gray-600 mb-4">
                {showAllDescription 
                  ? listingData.description 
                  : `${listingData.description.substring(0, 150)}...`
                }
              </p>
              <button 
                className="font-semibold underline hover:text-red-500 transition-colors"
                onClick={() => setShowAllDescription(!showAllDescription)}
              >
                {showAllDescription ? 'Show less' : 'Show more'}
              </button>
            </div>

            {/* Amenities */}
            <div className="border-b border-gray-200 pb-8 mb-8">
              <h3 className="text-xl font-semibold mb-6">What this place offers</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {listingData.amenities.slice(0, showAllAmenities ? listingData.amenities.length : 6).map((amenity, index) => (
                  <div key={index} className="flex items-center hover:bg-gray-50 p-2 rounded-lg transition-colors">
                    <i className="fas fa-check text-gray-700 mr-3 w-5"></i>
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
              <button 
                className="mt-6 border border-gray-800 rounded-lg px-4 py-3 font-medium hover:bg-gray-800 hover:text-white transition-colors"
                onClick={() => setShowAllAmenities(!showAllAmenities)}
              >
                {showAllAmenities ? 'Show less amenities' : 'Show all amenities'}
              </button>
            </div>
          </div>

          {/* Right Column - Booking Card */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 border border-gray-200 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <span className="text-2xl font-semibold">₹{listingData.price}</span>
                  <span className="text-gray-600"> night</span>
                </div>
                <div className="flex items-center">
                  <i className="fas fa-star text-red-500 mr-1"></i>
                  <span>{listingData.rating} · {listingData.reviews} reviews</span>
                </div>
              </div>

              <div className="border border-gray-300 rounded-lg overflow-hidden mb-4 hover:border-gray-400 transition-colors">
                <div className="grid grid-cols-2 border-b border-gray-300">
                  <div className="p-3 border-r border-gray-300 hover:bg-gray-50 transition-colors">
                    <label className="block text-xs font-semibold uppercase text-gray-500">CHECK-IN</label>
                    <input type="text" placeholder="Add date" className="w-full outline-none placeholder-gray-400 bg-transparent" />
                  </div>
                  <div className="p-3 hover:bg-gray-50 transition-colors">
                    <label className="block text-xs font-semibold uppercase text-gray-500">CHECKOUT</label>
                    <input type="text" placeholder="Add date" className="w-full outline-none placeholder-gray-400 bg-transparent" />
                  </div>
                </div>
                <div className="p-3 hover:bg-gray-50 transition-colors">
                  <label className="block text-xs font-semibold uppercase text-gray-500">GUESTS</label>
                  <input type="text" placeholder="1 guest" className="w-full outline-none placeholder-gray-400 bg-transparent" />
                </div>
              </div>

              <button className="w-full bg-gradient-to-r from-red-500 to-red-600 text-white py-3 rounded-lg font-semibold mb-4 hover:from-red-600 hover:to-red-700 transition-all shadow-md hover:shadow-lg">
                Check availability
              </button>

              <div className="text-center text-gray-600 mb-4 text-sm">
                You won't be charged yet
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between hover:bg-gray-50 p-1 rounded transition-colors">
                  <span className="underline">₹{listingData.price} x {listingData.days} nights</span>
                  <span>₹{listingData.price * listingData.days}</span>
                </div>
                <div className="flex justify-between hover:bg-gray-50 p-1 rounded transition-colors">
                  <span className="underline">Cleaning fee</span>
                  <span>₹800</span>
                </div>
                <div className="flex justify-between hover:bg-gray-50 p-1 rounded transition-colors">
                  <span className="underline">Service fee</span>
                  <span>₹1,208</span>
                </div>
              </div>

              <div className="border-t border-gray-300 mt-4 pt-4 flex justify-between font-semibold hover:bg-gray-50 p-1 rounded transition-colors">
                <span>Total</span>
                <span>₹{(listingData.price * listingData.days) + 800 + 1208}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingPage;