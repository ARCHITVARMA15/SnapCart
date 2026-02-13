"use client"
import { div, object } from 'motion/react-client'
import { useSession } from "next-auth/react";

import React from 'react'
import { motion } from "motion/react"
import { ArrowLeft, Building, CreditCard, CreditCardIcon, Home, Loader2, LocateFixed, MapPin, Navigation, Phone, Search, Truck, User } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { RootState } from '@/redux/store'
import { useSelector } from 'react-redux'
import { useState, useEffect } from 'react'

import { MapContainer, Marker, TileLayer, useMap } from 'react-leaflet'
import L, { LatLngExpression } from 'leaflet'
import "leaflet/dist/leaflet.css"
import axios from 'axios'
import { animate } from 'motion'
import { OpenStreetMapProvider } from 'leaflet-geosearch'

const markerIcon = new L.Icon({
    iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
    iconSize: [40, 40],
    iconAnchor: [20, 40],
})

function Checkout() {
    //1.step
    const { data: session, status } = useSession();
    //2.step
    const sessionUser = session?.user;


    const router = useRouter()
    //4.step
    //const { userData } = useSelector((state: RootState) => state.user)
    const {subTotal , deliveryFee,finalTotal,cartData} = useSelector((state: RootState) => state.cart)

    // const[address, setAddress] = useState({
    //     fullName:userData?.name,
    //     mobile:userData?.mobile,
    //     city:"",
    //     state:"",
    //     pincode:"",
    //     fullAddress:""
    // })

    //3.step
    useEffect(() => {
  console.log("Session user:", sessionUser);
}, [sessionUser]);

//5.step
    // useEffect(() => {
    //     console.log("Checkout userData:", userData);
    // }, [userData]);



    const [address, setAddress] = useState({
        fullName: "",
        mobile: "",
        city: "",
        state: "",
        pincode: "",
        fullAddress: ""
    });

    const [searchLoading, setSearchLoading] = useState(false)

    const [searchQuery, setSearchQuery] = useState("")

    const [position, setPosition] = useState<[number, number] | null>(null)
    const [paymentMethod, setPaymentMethod] = useState<"cod" | "online">("cod")

    useEffect(() => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((pos) => {
                const { latitude, longitude } = pos.coords
                setPosition([latitude, longitude])
            }, (err) => { console.log('location error', err) }, { enableHighAccuracy: true, maximumAge: 0, timeout: 10000 })
        }
    }, [])

    // useEffect(() => {
    //     if (!userData) return;

    //     setAddress((prev) => ({
    //         ...prev,
    //         fullName: userData.name || "",
    //         mobile: userData.mobile || ""
    //     }));
    // }, [userData]);

    useEffect(() => {
  if (!sessionUser) return;

  setAddress((prev) => ({
    ...prev,
    fullName: sessionUser.name || "",
    //mobile: sessionUser.phone || "",
  }));
}, [sessionUser]);


    // useEffect(() => {
    //     if (userData) {
    //         setAddress((prev) => ({ ...prev, fullName: userData.name || "" }))
    //         setAddress((prev) => ({ ...address, mobile: userData.mobile || "" }))
    //     }
    // }, [userData])


    const DraggableMarker: React.FC = () => {

        const map = useMap()

        useEffect(() => {
            map.setView(position as LatLngExpression, 15, { animate: true })
        }, [position, map])
        return <Marker icon={markerIcon} position={position as LatLngExpression}
            draggable={true}
            eventHandlers={{
                dragend: (e: L.LeafletEvent) => {
                    const marker = e.target as L.Marker
                    const { lat, lng } = marker.getLatLng()
                    setPosition([lat, lng])
                }
            }}

        />
    }

    const handleSearchQuery = async () => {
        setSearchLoading(true)
        const provider = new OpenStreetMapProvider();
        const results = await provider.search({ query: searchQuery });
        if (results) {
            setSearchLoading(false)
            setPosition([results[0].y, results[0].x])
        }

    }

    useEffect(() => {
        const fetchAddress = async () => {
            if (!position) return
            try {
                const result = await axios.get(`https://nominatim.openstreetmap.org/reverse?lat=${position[0]}&lon=${position[1]}&format=json`)
                console.log(result.data)
                setAddress(prev => ({
                    ...prev, city: result.data.address.city,
                    state: result.data.address.state,
                    pincode: result.data.address.postcode,
                    fullAddress: result.data.display_name
                }))
            } catch (error) {
                console.log(error)
            }
        }
        fetchAddress()
    }, [position])

    const handleCod = async ()=>{
        // if(!position){
        //     return null
        // 

        if (!position || !sessionUser?.id) {
    console.log("Missing position or user");
    return;
  
    }
        try{
           const result = await axios.post("/api/user/order",{
            userId:sessionUser.id,
            items:cartData.map(item=>(
                {
                
                    grocery: item._id,
                    name:item.name,
                    price: item.price,
                    unit: item.unit,
                    quantity:item.quantity,
                    image:item.image
                }
            )),
            totalAmount:finalTotal,
            address:{
                fullName:address.fullName,
                mobile:address.mobile,
                city:address.city,
                state:address.state,
                fullAddress:address.fullAddress,
                pincode:address.pincode,
                latitude:position[0],
                longitude:position[1]
            },
            paymentMethod
           }) 

           router.push("/user/order-success")
        }catch(error){
            console.log("error")
        }
    }

    const handleCurrentLocation = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition((pos) => {
                const { latitude, longitude } = pos.coords
                setPosition([latitude, longitude])
            }, (err) => { console.log('location error', err) }, { enableHighAccuracy: true, maximumAge: 0, timeout: 10000 })
        }
    }

    return (
        <div className='w-[92%] md:w-[80%] mx-auto py-10 relative'>
            <motion.button

                whileTap={{ scale: 0.97 }}
                className="absolute left-0 top-2 flex items-center gap-2 text-green-700 hover:text-green-800 font-semibold"
                onClick={() => router.push("/user/cart")}
            >
                <ArrowLeft size={16} />
                <span>Back to Cart</span>
            </motion.button>


            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-3xl md:text-4xl font-bold text-green-700 text-center mb-10"
            >
                Checkout
            </motion.h1>

            <div className='grid md:grid-cols-2 gap-8'>
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-gray-100"
                >
                    <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                        <MapPin className="text-green-600" /> Delivery Address
                    </h2>

                    <div className='space-y-4'>
                        {/* Name */}
                        <div className="relative">
                            <User className="absolute left-3 top-3 text-green-600" size={18} />
                            <input
                                type="text"
                                placeholder="Full Name"
                                value={address.fullName}
                                onChange={(e) =>
                                    setAddress({ ...address, fullName: e.target.value })
                                    //setAddress((prev)=>({...prev,fullName:address.fullName}))
                                }
                                className="pl-10 w-full border rounded-lg p-3 bg-gray-50"
                            />



                        </div>

                        {/* Phone */}
                        <div className="relative">
                            <Phone className="absolute left-3 top-3 text-green-600" size={18} />
                            <input
                                type="text"
                                placeholder='Phone No.'
                                value={address.mobile}
                                onChange={(e) =>
                                    setAddress({ ...address, mobile: e.target.value })
                                    //setAddress((prev)=>({...prev,mobile:address.mobile}))
                                }
                                className="pl-10 w-full border rounded-lg p-3 text-sm bg-gray-50 text-black font-medium"
                            />
                        </div>

                        {/* Full Address */}
                        <div className="relative">
                            <Home className="absolute left-3 top-3 text-green-600" size={18} />
                            <textarea
                                placeholder="Full Address (Building, Street, Area, etc.)"
                                value={address.fullAddress}
                                onChange={(e) =>
                                    setAddress((prev) => ({ ...prev, fullAddress: e.target.value }))
                                    //setAddress((prev)=>({...prev,fullAddress:address.fullAddress}))
                                }
                                className="pl-10 w-full border rounded-lg p-3 text-sm bg-gray-50 h-20 resize-none"
                            />
                        </div>

                        {/* City / State / Pincode */}
                        <div className="grid grid-cols-3 gap-3">
                            <div className="relative">
                                <Building className="absolute left-3 top-3 text-green-600" size={18} />
                                <input
                                    type="text"
                                    placeholder="City"
                                    className="pl-10 w-full border rounded-lg p-3 text-sm bg-gray-50"
                                    value={address.city}
                                    onChange={(e) =>
                                        setAddress((prev) => ({ ...prev, city: e.target.value }))
                                        // setAddress((prev)=>({...prev,city:address.city}))

                                    }
                                //readOnly
                                />
                            </div>
                            <div className="relative">
                                <Navigation className="absolute left-3 top-3 text-green-600" size={18} />
                                <input
                                    type="text"
                                    placeholder="State"
                                    className="pl-10 w-full border rounded-lg p-3 text-sm bg-gray-50"
                                    value={address.state}
                                    onChange={(e) =>
                                        setAddress((prev) => ({ ...prev, state: e.target.value }))}

                                //setAddress((prev)=>({...prev,state:address.state}))}
                                //readOnly
                                />
                            </div>
                            <div className="relative">
                                <Search className="absolute left-3 top-3 text-green-600" size={18} />
                                <input
                                    type="text"
                                    placeholder="Pincode"
                                    className="pl-10 w-full border rounded-lg p-3 text-sm bg-gray-50"
                                    value={address.pincode}
                                    onChange={(e) =>
                                        setAddress((prev) => ({ ...prev, pincode: e.target.value }))}
                                //setAddress((prev)=>({...prev,pincode:address.pincode}))}
                                //readOnly
                                />
                            </div>
                        </div>
                        {/* Search */}
                        <div className='flex gap-2 mt-3'>
                            <input type="text" placeholder='Search city or area...'
                                className="flex-1 border rounded-lg p-3 text-sm focus:ring-2 focus:ring-green-500 outline-none"
                                value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <button className="bg-green-600 text-white px-5 rounded-lg hover:bg-green-700 transition-all font-medium"
                                onClick={handleSearchQuery}
                            >
                                {searchLoading ? <Loader2 size={16} className='animate-spin' /> : "Search"}
                            </button>
                        </div>

                        <div className="relative mt-6 h-[330px] rounded-xl overflow-hidden border border-gray-200 shadow-inner">
                            {position &&
                                <MapContainer center={position as LatLngExpression} zoom={13} scrollWheelZoom={true}
                                    className='w-full h-full'
                                >
                                    <TileLayer
                                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                    />

                                    <DraggableMarker />


                                </MapContainer>}
                            <motion.button
                                whileTap={{ scale: 0.93 }}
                                className="absolute bottom-4 right-4 bg-green-600 text-white shadow-lg rounded-full p-3 hover:bg-green-700 transition-all flex items-center justify-center z-[999]"
                                onClick={handleCurrentLocation}
                            >
                                <LocateFixed size={22} />
                            </motion.button>


                        </div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 border border-gray-100 h-fit"
                >
                    <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                        <CreditCard className="text-green-600" /> Payment Method
                    </h2>

                    <div className='space-y-4 mb-6'>
                        <button
                            onClick={() => setPaymentMethod("online")}
                            className={`flex items-center gap-3 w-full border rounded-lg p-3 transition-all ${paymentMethod === "online"
                                    ? "border-green-600 bg-green-50 shadow-sm"
                                    : "hover:bg-gray-50"
                                }`}
                        >
                            <CreditCardIcon className='text-green-600'/><span className="font-medium text-gray-700">Pay Online(Stripe)</span>

                        </button>



                            <button
                            onClick={() => setPaymentMethod("cod")}
                            className={`flex items-center gap-3 w-full border rounded-lg p-3 transition-all ${paymentMethod === "cod"
                                    ? "border-green-600 bg-green-50 shadow-sm"
                                    : "hover:bg-gray-50"
                                }`}
                        >
                            <Truck className='text-green-600'/><span className="font-medium text-gray-700">Cash On Delivery</span>

                        </button>
                    </div>
                                 {/* 💰 Summary */}

                    <div className="border-t pt-4 text-gray-700 space-y-2 text-sm sm:text-base">
                        <div className='flex justify-between'>
                            <span className='font-semibold'>Subtotal</span>
                            <span className='font-semibold text-green-600'>₹{subTotal}</span>
                        </div>
                        <div className='flex justify-between'>
                            <span className='font-semibold'>Delivery Fee</span>
                            <span className='font-semibold text-green-600'>₹{deliveryFee}</span>
                        </div>
                        <div className='flex justify-between font-bold text-lg border-t pt-3'>
                            <span className='font-semibold'>Final Total </span>
                            <span className='font-semibold text-green-600'>₹{finalTotal}</span>
                        </div>
                        
                    </div>
                    <motion.button
                    whileTap={{scale:0.93}}
                    className="w-full mt-6 bg-green-600 text-white py-3 rounded-full hover:bg-green-700 transition-all font-semibold"
                    onClick={()=>{
                        if(paymentMethod=="cod"){
                            handleCod ()
                        }else{
                            null
                        }
                    }}
                    >
                                {paymentMethod=="cod"?"Place Order": "Pay & Place Order"}
                    </motion.button>
                </motion.div>
            </div>


        </div>
    )
}

export default Checkout 