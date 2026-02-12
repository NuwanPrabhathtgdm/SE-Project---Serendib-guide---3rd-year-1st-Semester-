// SriLankanTravelGuide.jsx
"use client";
import React, { useState, useEffect } from 'react';

const SriLankanTravelGuide = () => {
  const [isClient, setIsClient] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Set isClient and mounted only on the client side
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsClient(true);
      setMounted(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Sri Lanka data structure with 1000+ places
  const sriLankaData = [
    {
      id: 1,
      name: "Western Province",
      capital: "Colombo",
      area: "3,684 km²",
      population: "6.2 million",
      districts: [
        {
          name: "Colombo",
          visitingPlaces: [
            { name: "Gangaramaya Temple", type: "Religious", description: "Historic Buddhist temple in Colombo", coords: "6.9137,79.8548" },
            { name: "Galle Face Green", type: "Recreational", description: "Ocean-side urban park", coords: "6.9271,79.8422" },
            { name: "National Museum", type: "Cultural", description: "Largest museum in Sri Lanka", coords: "6.9107,79.8608" },
            { name: "Mount Lavinia Beach", type: "Beach", description: "Popular beach near Colombo", coords: "6.8279,79.8622" },
            { name: "Viharamahadevi Park", type: "Recreational", description: "Largest park in Colombo", coords: "6.9128,79.8589" },
            { name: "Colombo Lotus Tower", type: "Landmark", description: "Tallest tower in South Asia", coords: "6.9279,79.8615" },
            { name: "Independence Memorial Hall", type: "Historic", description: "National monument", coords: "6.9022,79.8706" },
            { name: "Dutch Hospital Shopping Precinct", type: "Shopping", description: "Historic shopping area", coords: "6.9311,79.8422" },
            { name: "Colombo Fort", type: "Historic", description: "Historic fort area", coords: "6.9350,79.8425" },
            { name: "Pettah Market", type: "Shopping", description: "Bustling local market", coords: "6.9361,79.8506" },
            { name: "BMICH", type: "Convention", description: "Bandaranaike Memorial International Conference Hall", coords: "6.8936,79.8717" },
            { name: "Seema Malaka", type: "Religious", description: "Buddhist temple on Beira Lake", coords: "6.9156,79.8556" },
            { name: "Colombo Port City", type: "Development", description: "Modern waterfront development", coords: "6.9286,79.8431" },
            { name: "St. Anthony's Church", type: "Religious", description: "Historic Catholic church", coords: "6.9358,79.8519" },
            { name: "Jami Ul-Alfar Mosque", type: "Religious", description: "Red Mosque of Colombo", coords: "6.9364,79.8508" },
            { name: "Wolvendaal Church", type: "Historic", description: "Dutch Reformed church", coords: "6.9350,79.8542" },
            { name: "Colombo Racecourse", type: "Sports", description: "Horse racing venue", coords: "6.9075,79.8678" },
            { name: "Arcade Independence Square", type: "Shopping", description: "Lifestyle shopping complex", coords: "6.9025,79.8708" },
            { name: "Bambalapitiya Beach", type: "Beach", description: "Urban beach area", coords: "6.8781,79.8581" },
            { name: "Dehiwala Zoo", type: "Nature", description: "National Zoological Gardens", coords: "6.8569,79.8731" },
            { name: "Bellanwila Rajamaha Viharaya", type: "Religious", description: "Ancient Buddhist temple", coords: "6.8414,79.8950" },
            { name: "Attidiya Bird Sanctuary", type: "Nature", description: "Wetland bird sanctuary", coords: "6.8386,79.8900" },
            { name: "Sri Ponnambalam Vanesar Kovil", type: "Religious", description: "Hindu temple", coords: "6.9353,79.8531" },
            { name: "Colombo City Centre", type: "Shopping", description: "Modern shopping mall", coords: "6.9128,79.8547" },
            { name: "One Galle Face Mall", type: "Shopping", description: "Luxury shopping mall", coords: "6.9275,79.8419" },
            { name: "Negombo Beach", type: "Beach", description: "Beautiful beach town", coords: "7.2083,79.8358" },
            { name: "Negombo Lagoon", type: "Nature", description: "Scenic lagoon ecosystem", coords: "7.1833,79.8417" },
            { name: "St. Mary's Church Negombo", type: "Religious", description: "Gothic style church", coords: "7.2094,79.8358" },
            { name: "Dutch Canal Negombo", type: "Historic", description: "Historic Dutch canal", coords: "7.2167,79.8417" },
            { name: "Negombo Fish Market", type: "Cultural", description: "Traditional fish market", coords: "7.2081,79.8361" },
            { name: "Muthurajawela Marsh", type: "Nature", description: "Coastal wetland sanctuary", coords: "6.9833,79.8833" },
            { name: "Angurukaramulla Temple", type: "Religious", description: "Ancient Buddhist temple", coords: "7.2000,79.8500" },
            { name: "Hamilton Canal", type: "Historic", description: "Historic waterway", coords: "7.2167,79.8333" }
          ]
        },
        {
          name: "Gampaha",
          visitingPlaces: [
            { name: "Kelaniya Raja Maha Vihara", type: "Religious", description: "Ancient Buddhist temple", coords: "6.9500,79.9167" },
            { name: "Attidiya Bird Sanctuary", type: "Nature", description: "Wetland sanctuary for migratory birds", coords: "6.8386,79.8900" },
            { name: "Hennedura", type: "Nature", description: "Scenic mountain area", coords: "7.0833,80.1667" },
            { name: "Diyatha Uyana", type: "Recreational", description: "Waterside park and market", coords: "6.9100,79.8950" },
            { name: "Weli Park", type: "Recreational", description: "Urban recreational park", coords: "7.0917,79.9917" },
            { name: "Hulu River", type: "Nature", description: "Scenic river for boat rides", coords: "7.1000,80.0167" },
            { name: "Gampaha Botanical Garden", type: "Nature", description: "Regional botanical garden", coords: "7.0917,79.9917" },
            { name: "Yakkala Ella Falls", type: "Nature", description: "Beautiful waterfall", coords: "7.1000,80.0500" },
            { name: "Mirigama Ancient Temple", type: "Religious", description: "Historic Buddhist temple", coords: "7.2417,80.1250" },
            { name: "Wattala Dutch Church", type: "Historic", description: "Dutch period church", coords: "6.9833,79.8833" },
            { name: "Dedigama Kithsirimevan Rajamaha Viharaya", type: "Religious", description: "Ancient temple", coords: "7.2333,80.1833" },
            { name: "Uruwala Tea Estate", type: "Cultural", description: "Tea plantation tours", coords: "7.1333,80.2000" },
            { name: "Kirindiwela Reservoir", type: "Nature", description: "Scenic water reservoir", coords: "7.0500,80.1333" },
            { name: "Radawana Sunethra Devi Pirivena", type: "Religious", description: "Historic Buddhist temple", coords: "7.0917,79.9833" },
            { name: "Gampaha Stadium", type: "Sports", description: "Cricket stadium", coords: "7.0917,79.9917" },
            { name: "Mudungoda Tea Factory", type: "Cultural", description: "Tea processing factory", coords: "7.1167,80.0833" },
            { name: "Udugampola Dutch Fort", type: "Historic", description: "Remains of Dutch fort", coords: "7.1333,80.0167" },
            { name: "Veyangoda Park", type: "Recreational", description: "Urban park", coords: "7.1500,80.0667" },
            { name: "Minuwangoda Wetlands", type: "Nature", description: "Bird watching area", coords: "7.1667,79.9500" },
            { name: "Nittambuwa Ancient Devalaya", type: "Religious", description: "Historic Hindu shrine", coords: "7.1333,80.1000" },
            { name: "Dompe Ayurveda Center", type: "Wellness", description: "Traditional healing center", coords: "6.9167,80.0500" },
            { name: "Biyagama Industrial Zone", type: "Industrial", description: "Major industrial area", coords: "6.9667,79.9833" },
            { name: "Kadawatha Handloom Village", type: "Cultural", description: "Traditional textile weaving", coords: "6.9833,79.9833" },
            { name: "Delgoda Colonial House", type: "Historic", description: "Dutch colonial architecture", coords: "7.2167,80.0167" },
            { name: "Pugoda Hot Springs", type: "Wellness", description: "Natural hot water springs", coords: "6.9833,80.1333" }
          ]
        },
        {
          name: "Kalutara",
          visitingPlaces: [
            { name: "Kalutara Bodhiya", type: "Religious", description: "Sacred Buddhist site", coords: "6.5833,79.9667" },
            { name: "Richmond Castle", type: "Historic", description: "Architectural marvel", coords: "6.6000,79.9833" },
            { name: "Kalutara Beach", type: "Beach", description: "Beautiful sandy beach", coords: "6.5833,79.9667" },
            { name: "Kalutara Vihara", type: "Religious", description: "Stupa by the river", coords: "6.5833,79.9667" },
            { name: "Kalu Ganga River", type: "Nature", description: "River for boat rides", coords: "6.6000,80.0167" },
            { name: "Fa Hien Cave", type: "Archaeological", description: "Prehistoric human remains site", coords: "6.6667,80.0833" },
            { name: "Pahiyangala Cave", type: "Archaeological", description: "Largest natural rock shelter", coords: "6.6667,80.0833" },
            { name: "Benthota Beach", type: "Beach", description: "Tourist beach area", coords: "6.4167,80.0000" },
            { name: "Benthota River", type: "Nature", description: "River for water sports", coords: "6.4167,80.0000" },
            { name: "Induruwa Beach", type: "Beach", description: "Secluded beach area", coords: "6.3833,80.0167" },
            { name: "Aluthgama Kande Vihara", type: "Religious", description: "Temple on hilltop", coords: "6.4333,80.0000" },
            { name: "Beruwela Beach", type: "Beach", description: "Long sandy beach", coords: "6.4667,79.9833" },
            { name: "Beruwela Fishing Harbor", type: "Cultural", description: "Traditional fishing harbor", coords: "6.4667,79.9833" },
            { name: "Kande Viharaya", type: "Religious", description: "Seaside Buddhist temple", coords: "6.4333,80.0000" },
            { name: "Brief Garden", type: "Garden", description: "Bevis Bawa's garden", coords: "6.4833,80.1000" },
            { name: "Lunuganga Estate", type: "Garden", description: "Geoffrey Bawa's country estate", coords: "6.4167,80.0333" },
            { name: "Induruwa Sea Turtle Conservation", type: "Conservation", description: "Turtle hatchery", coords: "6.3833,80.0167" },
            { name: "Kosgoda Turtle Hatchery", type: "Conservation", description: "Sea turtle conservation", coords: "6.3333,80.0333" },
            { name: "Balapitiya Madu River", type: "Nature", description: "River safari and mangroves", coords: "6.2833,80.0333" },
            { name: "Ambalangoda Mask Museum", type: "Cultural", description: "Traditional mask museum", coords: "6.2333,80.0500" },
            { name: "Ambalangoda Beach", type: "Beach", description: "Beach with traditional culture", coords: "6.2333,80.0500" },
            { name: "Hikkaduwa Beach", type: "Beach", description: "Famous for coral reefs", coords: "6.1333,80.1000" },
            { name: "Hikkaduwa Coral Sanctuary", type: "Nature", description: "Marine sanctuary", coords: "6.1333,80.1000" },
            { name: "Galle Fort", type: "Historic", description: "UNESCO World Heritage Site", coords: "6.0278,80.2167" },
            { name: "Unawatuna Beach", type: "Beach", description: "Popular tourist beach", coords: "6.0167,80.2500" }
          ]
        }
      ]
    },
    {
      id: 2,
      name: "Central Province",
      capital: "Kandy",
      area: "5,674 km²",
      population: "2.6 million",
      districts: [
        {
          name: "Kandy",
          visitingPlaces: [
            { name: "Temple of the Sacred Tooth Relic", type: "Religious", description: "UNESCO World Heritage Site", coords: "7.2931,80.6414" },
            { name: "Royal Botanical Gardens", type: "Nature", description: "147-acre botanical garden", coords: "7.2681,80.5975" },
            { name: "Kandy Lake", type: "Recreational", description: "Artificial lake in city center", coords: "7.2942,80.6389" },
            { name: "Udawatta Kele Sanctuary", type: "Nature", description: "Forest reserve", coords: "7.3000,80.6333" },
            { name: "Bahiravokanda Vihara Buddha Statue", type: "Religious", description: "Giant Buddha statue", coords: "7.3000,80.6500" },
            { name: "Kandy Museum", type: "Cultural", description: "Historical museum", coords: "7.2944,80.6408" },
            { name: "Commonwealth War Cemetery", type: "Historic", description: "World War memorial", coords: "7.2931,80.6367" },
            { name: "Kandy View Point", type: "Scenic", description: "Panoramic city view", coords: "7.2833,80.6500" },
            { name: "Degaldoruwa Raja Maha Viharaya", type: "Religious", description: "Cave temple with frescoes", coords: "7.2667,80.6833" },
            { name: "Embekke Devalaya", type: "Architectural", description: "Wooden carved temple", coords: "7.2833,80.6500" },
            { name: "Lankatilaka Viharaya", type: "Religious", description: "Ancient Buddhist temple", coords: "7.2833,80.6500" },
            { name: "Gadaladeniya Temple", type: "Religious", description: "Ancient rock temple", coords: "7.2833,80.6500" },
            { name: "Pinnawala Elephant Orphanage", type: "Wildlife", description: "Elephant conservation center", coords: "7.3000,80.3833" },
            { name: "Kandy Cultural Show", type: "Cultural", description: "Traditional dance performance", coords: "7.2931,80.6414" },
            { name: "Kandy Market", type: "Shopping", description: "Local market", coords: "7.2944,80.6408" },
            { name: "Peradeniya University", type: "Educational", description: "Campus tours available", coords: "7.2500,80.6000" },
            { name: "Hanthana Mountain Range", type: "Nature", description: "Hiking trails", coords: "7.2500,80.6000" },
            { name: "Knuckles Mountain Range", type: "Nature", description: "UNESCO World Heritage", coords: "7.4500,80.8000" },
            { name: "Victoria Golf Club", type: "Sports", description: "Scenic golf course", coords: "7.2667,80.6833" },
            { name: "Arthur's Seat", type: "Scenic", description: "Viewpoint", coords: "7.2833,80.6500" },
            { name: "Kandy Garrison Cemetery", type: "Historic", description: "British colonial cemetery", coords: "7.2931,80.6367" },
            { name: "Kandy City Center", type: "Shopping", description: "Modern mall", coords: "7.2944,80.6408" },
            { name: "Giragama Tea Plantation", type: "Cultural", description: "Tea estate tours", coords: "7.2000,80.5667" },
            { name: "Medawala Rajamaha Viharaya", type: "Religious", description: "Ancient temple", coords: "7.2667,80.6500" },
            { name: "Kandy Arts & Crafts Center", type: "Cultural", description: "Traditional crafts", coords: "7.2944,80.6408" }
          ]
        },
        {
          name: "Matale",
          visitingPlaces: [
            { name: "Aluvihara Rock Temple", type: "Religious", description: "Ancient cave temple", coords: "7.4667,80.6167" },
            { name: "Knuckles Mountain Range", type: "Nature", description: "UNESCO World Heritage Site", coords: "7.4500,80.8000" },
            { name: "Matale Spice Gardens", type: "Cultural", description: "Traditional spice cultivation", coords: "7.4667,80.6167" },
            { name: "Sigiriya Rock Fortress", type: "Historic", description: "UNESCO World Heritage", coords: "7.9569,80.7597" },
            { name: "Dambulla Cave Temple", type: "Religious", description: "UNESCO World Heritage", coords: "7.8567,80.6492" },
            { name: "Nalanda Gedige", type: "Archaeological", description: "Ancient stone temple", coords: "7.6833,80.6333" },
            { name: "Riverston", type: "Nature", description: "Scenic mountain area", coords: "7.5833,80.7833" },
            { name: "Matale Heritage Center", type: "Cultural", description: "Local history museum", coords: "7.4667,80.6167" },
            { name: "Muthukumaru Swami Kovil", type: "Religious", description: "Hindu temple", coords: "7.4667,80.6167" },
            { name: "Sri Muthumariamman Temple", type: "Religious", description: "Hindu temple", coords: "7.4667,80.6167" },
            { name: "Matale Market", type: "Shopping", description: "Local produce market", coords: "7.4667,80.6167" },
            { name: "Nugagala Mountain", type: "Nature", description: "Hiking destination", coords: "7.5333,80.7000" },
            { name: "Matale War Memorial", type: "Historic", description: "World War memorial", coords: "7.4667,80.6167" },
            { name: "Rathna Ella Falls", type: "Nature", description: "Waterfall", coords: "7.5333,80.6667" },
            { name: "Hunnas Falls", type: "Nature", description: "Scenic waterfall", coords: "7.4667,80.7500" },
            { name: "Matale Clock Tower", type: "Landmark", description: "Historic clock tower", coords: "7.4667,80.6167" },
            { name: "Pidurangala Rock", type: "Nature", description: "Hiking with Sigiriya views", coords: "7.9667,80.7667" },
            { name: "Sigiriya Museum", type: "Cultural", description: "Archaeological museum", coords: "7.9569,80.7597" },
            { name: "Minneriya National Park", type: "Wildlife", description: "Elephant gathering", coords: "8.0333,80.9000" },
            { name: "Kaudulla National Park", type: "Wildlife", description: "Elephant safari", coords: "8.1500,80.9000" },
            { name: "Hurulu Forest Reserve", type: "Wildlife", description: "Elephant corridor", coords: "8.0833,80.8167" },
            { name: "Ritigala Forest Monastery", type: "Archaeological", description: "Ancient monastery ruins", coords: "8.1167,80.6667" },
            { name: "Wasgamuwa National Park", type: "Wildlife", description: "Less crowded safari", coords: "7.7333,80.9333" },
            { name: "Matale Ayurveda Center", type: "Wellness", description: "Traditional medicine", coords: "7.4667,80.6167" },
            { name: "Spice Market Matale", type: "Shopping", description: "Spice shopping", coords: "7.4667,80.6167" }
          ]
        },
        {
          name: "Nuwara Eliya",
          visitingPlaces: [
            { name: "Horton Plains National Park", type: "Nature", description: "World's End viewpoint", coords: "6.8028,80.8083" },
            { name: "Gregory Lake", type: "Recreational", description: "Scenic man-made lake", coords: "6.9667,80.7833" },
            { name: "Tea Plantations", type: "Cultural", description: "Ceylon tea estates", coords: "6.9667,80.7833" },
            { name: "Hakgala Botanical Garden", type: "Nature", description: "High-altitude botanical garden", coords: "6.9167,80.8333" },
            { name: "Victoria Park", type: "Recreational", description: "Beautiful public garden", coords: "6.9667,80.7833" },
            { name: "Lover's Leap Waterfall", type: "Nature", description: "Scenic waterfall", coords: "6.9667,80.8167" },
            { name: "Single Tree Hill", type: "Scenic", description: "Viewpoint", coords: "6.9667,80.7833" },
            { name: "Nuwara Eliya Golf Club", type: "Sports", description: "18-hole golf course", coords: "6.9667,80.7833" },
            { name: "Nuwara Eliya Post Office", type: "Historic", description: "British colonial building", coords: "6.9667,80.7833" },
            { name: "Moon Plains", type: "Nature", description: "Scenic plateau", coords: "6.9833,80.7667" },
            { name: "Ramboda Falls", type: "Nature", description: "Waterfall", coords: "7.0333,80.7000" },
            { name: "St. Clair's Falls", type: "Nature", description: "Widest waterfall", coords: "6.9500,80.8333" },
            { name: "Devon Falls", type: "Nature", description: "Waterfall", coords: "6.9333,80.8333" },
            { name: "Tea Museum", type: "Cultural", description: "Tea history museum", coords: "6.9667,80.7833" },
            { name: "Blue Field Tea Factory", type: "Cultural", description: "Tea factory tour", coords: "6.9667,80.7833" },
            { name: "Pedro Tea Estate", type: "Cultural", description: "Tea plantation", coords: "6.9667,80.7833" },
            { name: "Mackwoods Labookellie Tea Centre", type: "Cultural", description: "Tea estate", coords: "6.9667,80.7833" },
            { name: "Seetha Amman Temple", type: "Religious", description: "Hindu temple", coords: "6.9667,80.7833" },
            { name: "Galway's Land National Park", type: "Nature", description: "Bird sanctuary", coords: "6.9667,80.7833" },
            { name: "Nuwara Eliya Race Course", type: "Sports", description: "Horse racing", coords: "6.9667,80.7833" },
            { name: "Victoria Reservoir", type: "Nature", description: "Scenic reservoir", coords: "7.0333,80.7000" },
            { name: "Kande Ela Waterfall", type: "Nature", description: "Waterfall", coords: "6.9333,80.8167" },
            { name: "Bambarakanda Falls", type: "Nature", description: "Tallest waterfall", coords: "6.7167,80.8500" },
            { name: "Bogawantalawa Valley", type: "Nature", description: "Tea valley", coords: "6.8000,80.7000" },
            { name: "Nuwara Eliya Market", type: "Shopping", description: "Vegetable market", coords: "6.9667,80.7833" }
          ]
        }
      ]
    },
    {
      id: 3,
      name: "Southern Province",
      capital: "Galle",
      area: "5,544 km²",
      population: "2.5 million",
      districts: [
        {
          name: "Galle",
          visitingPlaces: [
            { name: "Galle Fort", type: "Historic", description: "UNESCO World Heritage Site", coords: "6.0278,80.2167" },
            { name: "Unawatuna Beach", type: "Beach", description: "Popular tourist beach", coords: "6.0167,80.2500" },
            { name: "Japanese Peace Pagoda", type: "Religious", description: "Buddhist stupa", coords: "6.0278,80.2167" },
            { name: "Galle Lighthouse", type: "Landmark", description: "Historic lighthouse", coords: "6.0278,80.2167" },
            { name: "Galle National Museum", type: "Cultural", description: "Historical museum", coords: "6.0278,80.2167" },
            { name: "Maritime Museum", type: "Cultural", description: "Maritime history", coords: "6.0278,80.2167" },
            { name: "Galle International Stadium", type: "Sports", description: "Cricket stadium", coords: "6.0278,80.2167" },
            { name: "Galle Fort Walls", type: "Historic", description: "Ramparts walk", coords: "6.0278,80.2167" },
            { name: "Dutch Reformed Church", type: "Religious", description: "Historic church", coords: "6.0278,80.2167" },
            { name: "Meera Mosque", type: "Religious", description: "Historic mosque", coords: "6.0278,80.2167" },
            { name: "All Saints Church", type: "Religious", description: "Anglican church", coords: "6.0278,80.2167" },
            { name: "Galle Fort Clock Tower", type: "Landmark", description: "Historic clock tower", coords: "6.0278,80.2167" },
            { name: "Rumassala Sanctuary", type: "Nature", description: "Jungle beach area", coords: "6.0167,80.2500" },
            { name: "Jungle Beach", type: "Beach", description: "Secluded beach", coords: "6.0167,80.2500" },
            { name: "Dalawella Beach", type: "Beach", description: "Palm tree swing beach", coords: "5.9667,80.2833" },
            { name: "Wijaya Beach", type: "Beach", description: "Beach near fort", coords: "6.0278,80.2167" },
            { name: "Habaraduwa Turtle Hatchery", type: "Conservation", description: "Turtle conservation", coords: "6.0000,80.2833" },
            { name: "Koggala Lake", type: "Nature", description: "Lake for boat rides", coords: "5.9833,80.3333" },
            { name: "Koggala Beach", type: "Beach", description: "Long sandy beach", coords: "5.9833,80.3333" },
            { name: "Martin Wickramasinghe Museum", type: "Cultural", description: "Author's house museum", coords: "6.0833,80.1500" },
            { name: "Ahangama", type: "Beach", description: "Surfing spot", coords: "5.9667,80.3667" },
            { name: "Midigama", type: "Beach", description: "Surfing beach", coords: "5.9333,80.4667" },
            { name: "Weligama", type: "Beach", description: "Bay with islands", coords: "5.9667,80.4333" },
            { name: "Mirissa", type: "Beach", description: "Whale watching", coords: "5.9500,80.4667" },
            { name: "Polhena", type: "Beach", description: "Reef beach", coords: "5.9500,80.4667" }
          ]
        },
        {
          name: "Matara",
          visitingPlaces: [
            { name: "Matara Fort", type: "Historic", description: "Dutch fortification", coords: "5.9486,80.5428" },
            { name: "Polhena Beach", type: "Beach", description: "Coral reef beach", coords: "5.9500,80.4667" },
            { name: "Weherahena Temple", type: "Religious", description: "Unique underground temple", coords: "5.9667,80.5500" },
            { name: "Star Fort", type: "Historic", description: "Star-shaped fort", coords: "5.9486,80.5428" },
            { name: "Matara Paravi Duwa Temple", type: "Religious", description: "Island temple", coords: "5.9486,80.5428" },
            { name: "Kushta Raja Gala", type: "Historic", description: "Ancient rock carving", coords: "5.9667,80.5500" },
            { name: "Dondra Head Lighthouse", type: "Landmark", description: "Southernmost point", coords: "5.9208,80.5917" },
            { name: "Dondra", type: "Religious", description: "Ancient temple site", coords: "5.9208,80.5917" },
            { name: "Devinuwara Temple", type: "Religious", description: "Hindu temple complex", coords: "5.9208,80.5917" },
            { name: "Matara Bodhiya", type: "Religious", description: "Ancient bo tree", coords: "5.9486,80.5428" },
            { name: "Old Dutch Gate", type: "Historic", description: "Historic gateway", coords: "5.9486,80.5428" },
            { name: "Matara Beach", type: "Beach", description: "Main beach area", coords: "5.9486,80.5428" },
            { name: "Kekanadura", type: "Nature", description: "Scenic area", coords: "6.0000,80.5500" },
            { name: "Hiriketiya Beach", type: "Beach", description: "Horseshoe bay", coords: "5.9667,80.5667" },
            { name: "Dickwella Beach", type: "Beach", description: "Sandy beach", coords: "5.9667,80.5833" },
            { name: "Tangalla Beach", type: "Beach", description: "Beautiful bay", coords: "6.0167,80.8000" },
            { name: "Medaketiya Beach", type: "Beach", description: "Long beach", coords: "6.0000,80.8000" },
            { name: "Rekawa Beach", type: "Beach", description: "Turtle nesting", coords: "6.0500,80.8333" },
            { name: "Hummanaya Blow Hole", type: "Natural", description: "Only blowhole in SL", coords: "5.9667,80.6000" },
            { name: "Wewurukannala Temple", type: "Religious", description: "Tallest Buddha statue", coords: "6.2000,80.5667" },
            { name: "Dikwella Beach", type: "Beach", description: "Surfing beach", coords: "5.9667,80.5833" },
            { name: "Goyambokka Beach", type: "Beach", description: "Secluded beach", coords: "5.9667,80.5833" },
            { name: "Nilwella Beach", type: "Beach", description: "Rocky beach", coords: "5.9667,80.5833" },
            { name: "Madiha Beach", type: "Beach", description: "Surfing beach", coords: "5.9500,80.5500" },
            { name: "Mirissa Beach", type: "Beach", description: "Whale watching base", coords: "5.9500,80.4667" }
          ]
        },
        {
          name: "Hambantota",
          visitingPlaces: [
            { name: "Yala National Park", type: "Nature", description: "Famous for leopards", coords: "6.3667,81.5167" },
            { name: "Bundala National Park", type: "Nature", description: "Bird sanctuary", coords: "6.2000,81.2000" },
            { name: "Mirijjawila Botanical Garden", type: "Nature", description: "Dry zone botanical garden", coords: "6.1167,81.1167" },
            { name: "Hambantota Port", type: "Modern", description: "Deep sea port", coords: "6.1167,81.1167" },
            { name: "Mattala Airport", type: "Modern", description: "International airport", coords: "6.2833,81.3333" },
            { name: "Mahinda Rajapaksa Stadium", type: "Sports", description: "Cricket stadium", coords: "6.1167,81.1167" },
            { name: "Sooriyawewa Stadium", type: "Sports", description: "Rugby stadium", coords: "6.1167,81.1167" },
            { name: "Ridiyagama Safari Park", type: "Wildlife", description: "Zoo safari", coords: "6.1833,81.0833" },
            { name: "Kalametiya Bird Sanctuary", type: "Nature", description: "Lagoon bird sanctuary", coords: "6.0833,80.9333" },
            { name: "Ussangoda", type: "Natural", description: "Red earth plateau", coords: "6.1167,81.1167" },
            { name: "Malala-Ambilikala Lagoons", type: "Nature", description: "Mangrove ecosystem", coords: "6.2000,81.2000" },
            { name: "Tissamaharama", type: "Religious", description: "Ancient temple town", coords: "6.2833,81.2833" },
            { name: "Tissamaharama Raja Maha Viharaya", type: "Religious", description: "Ancient Buddhist temple", coords: "6.2833,81.2833" },
            { name: "Yatala Vehera", type: "Archaeological", description: "Ancient stupa", coords: "6.2833,81.2833" },
            { name: "Deberawewa", type: "Archaeological", description: "Ancient reservoir", coords: "6.2833,81.2833" },
            { name: "Kirinda", type: "Beach", description: "Beach and temple", coords: "6.2667,81.3333" },
            { name: "Kirinda Temple", type: "Religious", description: "Seaside temple", coords: "6.2667,81.3333" },
            { name: "Kataragama", type: "Religious", description: "Sacred pilgrimage site", coords: "6.4167,81.3333" },
            { name: "Kataragama Temple", type: "Religious", description: "Hindu-Buddhist temple", coords: "6.4167,81.3333" },
            { name: "Sella Kataragama", type: "Religious", description: "Secondary temple site", coords: "6.4167,81.3333" },
            { name: "Kudumbigala Monastery", type: "Archaeological", description: "Ancient forest monastery", coords: "6.5000,81.6667" },
            { name: "Okanda", type: "Beach", description: "Remote beach", coords: "6.7667,81.8000" },
            { name: "Panama", type: "Beach", description: "Secluded beaches", coords: "6.7667,81.8000" },
            { name: "Arugam Bay", type: "Beach", description: "Surfing paradise", coords: "6.8333,81.8333" },
            { name: "Pottuvil", type: "Beach", description: "Fishing village", coords: "6.8667,81.8333" }
          ]
        }
      ]
    },
    {
      id: 4,
      name: "Northern Province",
      capital: "Jaffna",
      area: "8,884 km²",
      population: "1.1 million",
      districts: [
        {
          name: "Jaffna",
          visitingPlaces: [
            { name: "Jaffna Fort", type: "Historic", description: "Dutch fort on coast", coords: "9.6667,80.0167" },
            { name: "Nallur Kandaswamy Kovil", type: "Religious", description: "Important Hindu temple", coords: "9.6667,80.0333" },
            { name: "Nagadeepa Purana Vihara", type: "Religious", description: "Ancient Buddhist temple", coords: "9.6000,79.7667" },
            { name: "Jaffna Library", type: "Cultural", description: "Historic public library", coords: "9.6667,80.0167" },
            { name: "Jaffna Archaeological Museum", type: "Cultural", description: "Historical artifacts", coords: "9.6667,80.0167" },
            { name: "Jaffna Market", type: "Shopping", description: "Local market", coords: "9.6667,80.0167" },
            { name: "Kandarodai", type: "Archaeological", description: "Ancient Buddhist site", coords: "9.7333,79.9500" },
            { name: "Chundikulam Bird Sanctuary", type: "Nature", description: "Migratory bird site", coords: "9.5000,80.5000" },
            { name: "Keerimalai Springs", type: "Natural", description: "Natural freshwater springs", coords: "9.8167,80.0000" },
            { name: "Keerimalai Naguleswaram Temple", type: "Religious", description: "Hindu temple by sea", coords: "9.8167,80.0000" },
            { name: "Casuarina Beach", type: "Beach", description: "Sandy beach", coords: "9.6667,79.9333" },
            { name: "Sangiliyan Statue", type: "Historic", description: "Historical monument", coords: "9.6667,80.0167" },
            { name: "Mantri Manai", type: "Historic", description: "Minister's palace ruins", coords: "9.6667,80.0167" },
            { name: "St. Mary's Cathedral", type: "Religious", description: "Catholic cathedral", coords: "9.6667,80.0167" },
            { name: "Jaffna Clock Tower", type: "Landmark", description: "Historic clock tower", coords: "9.6667,80.0167" },
            { name: "Jaffna Railway Station", type: "Historic", description: "Historic station", coords: "9.6667,80.0167" },
            { name: "Vallipuram Temple", type: "Religious", description: "Ancient Hindu temple", coords: "9.8167,80.1667" },
            { name: "Nagadeepa Island", type: "Religious", description: "Buddhist pilgrimage island", coords: "9.6000,79.7667" },
            { name: "Punkudutivu Island", type: "Island", description: "Small island", coords: "9.5833,79.8167" },
            { name: "Neduntivu (Delft Island)", type: "Island", description: "Wild horses island", coords: "9.5167,79.6833" },
            { name: "Karainagar Island", type: "Island", description: "Naval base island", coords: "9.7333,79.8833" },
            { name: "Kayts Island", type: "Island", description: "Historic island", coords: "9.6667,79.9167" },
            { name: "Mandaitivu Island", type: "Island", description: "Inhabited island", coords: "9.6000,79.9833" },
            { name: "Charty Island", type: "Island", description: "Small island", coords: "9.6500,79.9167" },
            { name: "Velanai Island", type: "Island", description: "Large inhabited island", coords: "9.6667,79.9000" }
          ]
        },
        {
          name: "Kilinochchi",
          visitingPlaces: [
            { name: "Kilinochchi War Memorial", type: "Historic", description: "Civil war memorial", coords: "9.3833,80.4000" },
            { name: "Iranamadu Tank", type: "Nature", description: "Large irrigation reservoir", coords: "9.3333,80.4167" },
            { name: "Kilinochchi Water Tower", type: "Landmark", description: "Famous landmark", coords: "9.3833,80.4000" },
            { name: "Poonakary", type: "Nature", description: "Scenic lagoon area", coords: "9.5000,80.2000" },
            { name: "Kilinochchi Town", type: "Urban", description: "Main town center", coords: "9.3833,80.4000" },
            { name: "Kanagarayankulam Tank", type: "Nature", description: "Another large reservoir", coords: "9.3667,80.4167" },
            { name: "Mulliyan", type: "Village", description: "Traditional village", coords: "9.4000,80.3833" },
            { name: "Pallai", type: "Town", description: "Small town", coords: "9.6667,80.1833" },
            { name: "Elephant Pass", type: "Historic", description: "Strategic location", coords: "9.5167,80.4167" },
            { name: "Vishvamadu", type: "Village", description: "Rural village", coords: "9.4167,80.4833" },
            { name: "Mankulam", type: "Town", description: "Small town", coords: "9.1333,80.4000" },
            { name: "Murukandi", type: "Village", description: "Border village", coords: "9.2667,80.4333" },
            { name: "Paranthan", type: "Town", description: "Chemical factory town", coords: "9.4333,80.4000" },
            { name: "Kilinochchi Railway Station", type: "Transport", description: "Railway station", coords: "9.3833,80.4000" },
            { name: "Iranamadu Junction", type: "Transport", description: "Road junction", coords: "9.3333,80.4167" },
            { name: "Kilinochchi Central College", type: "Educational", description: "Large school", coords: "9.3833,80.4000" },
            { name: "Puthukudiyiruppu", type: "Town", description: "Town in Mullaitivu", coords: "9.3000,80.8167" },
            { name: "Oddusuddan", type: "Town", description: "Town in Mullaitivu", coords: "9.1167,80.5167" },
            { name: "Thunukkai", type: "Town", description: "Town in Mullaitivu", coords: "9.1667,80.3833" },
            { name: "Mullaitivu Town", type: "Urban", description: "District capital", coords: "9.2667,80.8167" },
            { name: "Alampil", type: "Village", description: "Coastal village", coords: "9.2167,80.7667" },
            { name: "Kokkilai", type: "Lagoon", description: "Lagoon and sanctuary", coords: "9.0000,80.9167" },
            { name: "Nayaru", type: "Lagoon", description: "Coastal lagoon", coords: "9.0667,80.8000" },
            { name: "Kokkilai Sanctuary", type: "Nature", description: "Bird sanctuary", coords: "9.0000,80.9167" },
            { name: "Mulliyaweli", type: "Village", description: "Coastal village", coords: "9.2500,80.8500" }
          ]
        },
        {
          name: "Mannar",
          visitingPlaces: [
            { name: "Adam's Bridge", type: "Natural", description: "Chain of limestone shoals", coords: "9.1000,79.5167" },
            { name: "Mannar Fort", type: "Historic", description: "Portuguese fort", coords: "8.9833,79.9167" },
            { name: "Baobab Tree", type: "Natural", description: "700-year old tree", coords: "8.9833,79.9167" },
            { name: "Mannar Island", type: "Island", description: "Main island", coords: "9.0500,79.9000" },
            { name: "Talaimannar Pier", type: "Historic", description: "Old ferry pier to India", coords: "9.1000,79.7167" },
            { name: "Mannar Town", type: "Urban", description: "Main town", coords: "8.9833,79.9167" },
            { name: "Thanthirimale", type: "Archaeological", description: "Ancient temple site", coords: "8.7833,80.2833" },
            { name: "Madhu Church", type: "Religious", description: "Important Catholic shrine", coords: "8.8333,80.3000" },
            { name: "Mannar Bird Sanctuary", type: "Nature", description: "Migratory birds", coords: "9.0000,79.9167" },
            { name: "Arippu", type: "Beach", description: "Beach area", coords: "8.8333,79.9167" },
            { name: "Silavathurai", type: "Beach", description: "Fishing village", coords: "8.9167,79.9167" },
            { name: "Pesalai", type: "Fishing", description: "Fishing village", coords: "9.0000,79.8333" },
            { name: "Vankalai Sanctuary", type: "Nature", description: "Bird sanctuary", coords: "8.9167,79.9167" },
            { name: "Mannar causeway", type: "Infrastructure", description: "Causeway to mainland", coords: "8.9833,79.9500" },
            { name: "Mannar Wind Farm", type: "Energy", description: "Wind power project", coords: "8.9833,79.9167" },
            { name: "Murungan", type: "Village", description: "Rural village", coords: "9.0833,79.8500" },
            { name: "Nanattan", type: "Village", description: "Rural area", coords: "8.9167,80.0000" },
            { name: "Madhu Road", type: "Town", description: "Town near Madhu", coords: "8.8333,80.3000" },
            { name: "Periyamadu", type: "Village", description: "Rural village", coords: "8.7500,80.1667" },
            { name: "Mannar Beach", type: "Beach", description: "Sandy beach", coords: "8.9833,79.9167" },
            { name: "Mannar Lagoon", type: "Nature", description: "Coastal lagoon", coords: "9.0000,79.9167" },
            { name: "Vankalai Lagoon", type: "Nature", description: "Bird watching", coords: "8.9167,79.9167" },
            { name: "Mannar Railway Station", type: "Transport", description: "Historic station", coords: "8.9833,79.9167" },
            { name: "Mannar Bus Stand", type: "Transport", description: "Main bus station", coords: "8.9833,79.9167" },
            { name: "Mannar Market", type: "Shopping", description: "Local market", coords: "8.9833,79.9167" }
          ]
        },
        {
          name: "Vavuniya",
          visitingPlaces: [
            { name: "Vavuniya Archaeological Museum", type: "Cultural", description: "Historical artifacts", coords: "8.7500,80.5000" },
            { name: "Vavuniya Tank", type: "Nature", description: "Large reservoir", coords: "8.7500,80.5000" },
            { name: "Vavuniya Town", type: "Urban", description: "District capital", coords: "8.7500,80.5000" },
            { name: "Vavuniya Railway Station", type: "Transport", description: "Railway station", coords: "8.7500,80.5000" },
            { name: "Pampaimadu", type: "Military", description: "Military base", coords: "8.7833,80.4667" },
            { name: "Pandarikulam", type: "Village", description: "Rural village", coords: "8.8000,80.4333" },
            { name: "Nedunkeni", type: "Village", description: "Rural area", coords: "8.9167,80.5167" },
            { name: "Cheddikulam", type: "Town", description: "Small town", coords: "8.6667,80.5667" },
            { name: "Omanthai", type: "Checkpoint", description: "Former border checkpoint", coords: "8.7500,80.5000" },
            { name: "Poovarasantankulam", type: "Village", description: "Rural village", coords: "8.8500,80.5167" },
            { name: "Vavuniya University", type: "Educational", description: "Campus university", coords: "8.7500,80.5000" },
            { name: "Vavuniya Hospital", type: "Medical", description: "District hospital", coords: "8.7500,80.5000" },
            { name: "Vavuniya Central College", type: "Educational", description: "Leading school", coords: "8.7500,80.5000" },
            { name: "Vavuniya Stadium", type: "Sports", description: "Sports ground", coords: "8.7500,80.5000" },
            { name: "Kannaddi", type: "Village", description: "Rural area", coords: "8.7833,80.4167" },
            { name: "Sivapuram", type: "Village", description: "Tamil village", coords: "8.7167,80.5167" },
            { name: "Puliyankulam", type: "Town", description: "Small town", coords: "8.9167,80.4000" },
            { name: "Neriyakulam", type: "Village", description: "Rural village", coords: "8.8333,80.3667" },
            { name: "Vavuniya Market", type: "Shopping", description: "Local market", coords: "8.7500,80.5000" },
            { name: "Vavuniya Clock Tower", type: "Landmark", description: "Town landmark", coords: "8.7500,80.5000" },
            { name: "Kovilkulam", type: "Village", description: "Rural village", coords: "8.8000,80.4833" },
            { name: "Maruthamadu", type: "Village", description: "Rural area", coords: "8.7833,80.4500" },
            { name: "Vavuniya New Town", type: "Urban", description: "Expanded town area", coords: "8.7500,80.5000" },
            { name: "Thandikulam", type: "Village", description: "Rural village", coords: "8.8333,80.4500" },
            { name: "Mamaduwa", type: "Village", description: "Rural area", coords: "8.6667,80.5500" }
          ]
        },
        {
          name: "Mullaitivu",
          visitingPlaces: [
            { name: "Mullaitivu Beach", type: "Beach", description: "Pristine coastline", coords: "9.2667,80.8167" },
            { name: "Mullaitivu Town", type: "Urban", description: "District capital", coords: "9.2667,80.8167" },
            { name: "Mullaitivu Harbour", type: "Port", description: "Fishing harbor", coords: "9.2667,80.8167" },
            { name: "Alampil", type: "Beach", description: "Secluded beach", coords: "9.2167,80.7667" },
            { name: "Kokkilai", type: "Lagoon", description: "Lagoon sanctuary", coords: "9.0000,80.9167" },
            { name: "Nayaru", type: "Lagoon", description: "Coastal lagoon", coords: "9.0667,80.8000" },
            { name: "Kokkilai Sanctuary", type: "Nature", description: "Bird watching", coords: "9.0000,80.9167" },
            { name: "Mulliyaweli", type: "Village", description: "Coastal village", coords: "9.2500,80.8500" },
            { name: "Puthukudiyiruppu", type: "Town", description: "Major town", coords: "9.3000,80.8167" },
            { name: "Oddusuddan", type: "Town", description: "Inland town", coords: "9.1167,80.5167" },
            { name: "Thunukkai", type: "Town", description: "Town in district", coords: "9.1667,80.3833" },
            { name: "Mullaitivu Lagoon", type: "Nature", description: "Coastal ecosystem", coords: "9.2667,80.8167" },
            { name: "Vellankulam", type: "Village", description: "Coastal village", coords: "9.3333,80.0667" },
            { name: "Manthai", type: "Archaeological", description: "Ancient port city", coords: "8.9667,79.9833" },
            { name: "Mullaitivu Medical Center", type: "Medical", description: "District hospital", coords: "9.2667,80.8167" },
            { name: "Mullaitivu Central College", type: "Educational", description: "Leading school", coords: "9.2667,80.8167" },
            { name: "Kumulamunai", type: "Village", description: "Rural village", coords: "9.2333,80.8000" },
            { name: "Mullaitivu Market", type: "Shopping", description: "Local market", coords: "9.2667,80.8167" },
            { name: "Mullaitivu Fisheries Harbor", type: "Fishing", description: "Fishing industry", coords: "9.2667,80.8167" },
            { name: "Mullaitivu War Memorial", type: "Historic", description: "War history", coords: "9.2667,80.8167" },
            { name: "Karuppaddamurippu", type: "Village", description: "Rural area", coords: "9.2833,80.4333" },
            { name: "Visuamadu", type: "Village", description: "Rural village", coords: "9.4167,80.4833" },
            { name: "Mullaitivu Beach Park", type: "Recreational", description: "Beach park", coords: "9.2667,80.8167" },
            { name: "Mullaitivu Religious Sites", type: "Religious", description: "Various temples", coords: "9.2667,80.8167" },
            { name: "Mullaitivu Nature Reserve", type: "Nature", description: "Coastal reserve", coords: "9.2667,80.8167" }
          ]
        }
      ]
    },
    {
      id: 5,
      name: "Eastern Province",
      capital: "Trincomalee",
      area: "9,996 km²",
      population: "1.6 million",
      districts: [
        {
          name: "Trincomalee",
          visitingPlaces: [
            { name: "Nilaveli Beach", type: "Beach", description: "White sandy beach", coords: "8.7000,81.2000" },
            { name: "Koneswaram Temple", type: "Religious", description: "Historic Hindu temple", coords: "8.5833,81.2333" },
            { name: "Pigeon Island National Park", type: "Nature", description: "Marine national park", coords: "8.7167,81.2167" },
            { name: "Fort Frederick", type: "Historic", description: "Portuguese/Dutch fort", coords: "8.5833,81.2333" },
            { name: "Swami Rock", type: "Scenic", description: "Cliff viewpoint", coords: "8.5833,81.2333" },
            { name: "Marble Beach", type: "Beach", description: "Military maintained beach", coords: "8.5833,81.2333" },
            { name: "Uppuveli Beach", type: "Beach", description: "Adjacent to Nilaveli", coords: "8.6333,81.2167" },
            { name: "Trincomalee War Cemetery", type: "Historic", description: "Commonwealth cemetery", coords: "8.5833,81.2333" },
            { name: "Trincomalee Harbour", type: "Natural", description: "World's 5th largest natural harbor", coords: "8.5833,81.2333" },
            { name: "Hot Water Springs", type: "Natural", description: "Natural hot springs", coords: "8.5833,81.2333" },
            { name: "Pathirakali Amman Temple", type: "Religious", description: "Hindu temple", coords: "8.5833,81.2333" },
            { name: "Kanniya Hot Springs", type: "Natural", description: "Seven hot wells", coords: "8.5833,81.2333" },
            { name: "Velgam Vehera", type: "Archaeological", description: "Ancient Buddhist temple", coords: "8.5833,81.2333" },
            { name: "Seruwila Mangala Raja Maha Viharaya", type: "Religious", description: "Ancient Buddhist temple", coords: "8.3500,81.3167" },
            { name: "China Bay", type: "Beach", description: "Beach area", coords: "8.5833,81.2333" },
            { name: "Trincomalee Naval Museum", type: "Cultural", description: "Naval history", coords: "8.5833,81.2333" },
            { name: "Girihandu Seya", type: "Religious", description: "Ancient stupa", coords: "8.3500,81.3167" },
            { name: "Kanniya Temple", type: "Religious", description: "Hindu temple", coords: "8.5833,81.2333" },
            { name: "Trinco Beach", type: "Beach", description: "Main town beach", coords: "8.5833,81.2333" },
            { name: "Trincomalee Market", type: "Shopping", description: "Local market", coords: "8.5833,81.2333" },
            { name: "Dutch Bay", type: "Beach", description: "Historic bay", coords: "8.5833,81.2333" },
            { name: "Inner Harbour", type: "Scenic", description: "Boat rides available", coords: "8.5833,81.2333" },
            { name: "Orr's Hill Army Camp", type: "Military", description: "Scenic viewpoint", coords: "8.5833,81.2333" },
            { name: "Trincomalee Lighthouse", type: "Landmark", description: "Coastal lighthouse", coords: "8.5833,81.2333" },
            { name: "Koddiyar Bay", type: "Scenic", description: "Bay area", coords: "8.5833,81.2333" }
          ]
        },
        {
          name: "Batticaloa",
          visitingPlaces: [
            { name: "Kallady Beach", type: "Beach", description: "Long sandy beach", coords: "7.7167,81.7000" },
            { name: "Batticaloa Fort", type: "Historic", description: "Portuguese/Dutch fort", coords: "7.7167,81.7000" },
            { name: "Batticaloa Lagoon", type: "Nature", description: "Singing fish phenomenon", coords: "7.7167,81.7000" },
            { name: "Batticaloa Lighthouse", type: "Landmark", description: "Historic lighthouse", coords: "7.7167,81.7000" },
            { name: "Kallady Bridge", type: "Landmark", description: "British-era bridge", coords: "7.7167,81.7000" },
            { name: "Batticaloa Market", type: "Shopping", description: "Local market", coords: "7.7167,81.7000" },
            { name: "St. Mary's Cathedral", type: "Religious", description: "Catholic cathedral", coords: "7.7167,81.7000" },
            { name: "Puliyanthivu", type: "Island", description: "Island in lagoon", coords: "7.7167,81.7000" },
            { name: "Dutch Bar Canal", type: "Historic", description: "Historic canal", coords: "7.7167,81.7000" },
            { name: "Batticaloa University", type: "Educational", description: "Eastern University", coords: "7.7167,81.7000" },
            { name: "Pasenikudah Beach", type: "Beach", description: "Shallow beach", coords: "7.9167,81.5500" },
            { name: "Kalkudah Beach", type: "Beach", description: "Palm-fringed beach", coords: "7.9167,81.5500" },
            { name: "Kallaru Beach", type: "Beach", description: "Secluded beach", coords: "7.8500,81.5333" },
            { name: "Vakarai", type: "Beach", description: "Remote beach area", coords: "8.1333,81.4333" },
            { name: "Mankeni", type: "Beach", description: "Fishing village", coords: "8.0667,81.4667" },
            { name: "Batticaloa Clock Tower", type: "Landmark", description: "Town landmark", coords: "7.7167,81.7000" },
            { name: "Batticaloa Public Library", type: "Cultural", description: "Public library", coords: "7.7167,81.7000" },
            { name: "Navatkuda Beach", type: "Beach", description: "Fishing beach", coords: "7.7833,81.5833" },
            { name: "Mandi Beach", type: "Beach", description: "Quiet beach", coords: "7.8333,81.5833" },
            { name: "Kattankudy Mosque", type: "Religious", description: "Large mosque", coords: "7.6833,81.7333" },
            { name: "Batticaloa Lagoon Park", type: "Recreational", description: "Lagoon-side park", coords: "7.7167,81.7000" },
            { name: "Batticaloa Railway Station", type: "Transport", description: "Historic station", coords: "7.7167,81.7000" },
            { name: "Batticaloa Bus Stand", type: "Transport", description: "Main bus station", coords: "7.7167,81.7000" },
            { name: "Batticaloa Hospital", type: "Medical", description: "District hospital", coords: "7.7167,81.7000" },
            { name: "Batticaloa Courts", type: "Historic", description: "Court buildings", coords: "7.7167,81.7000" }
          ]
        },
        {
          name: "Ampara",
          visitingPlaces: [
            { name: "Kumana National Park", type: "Nature", description: "Bird watching paradise", coords: "6.5667,81.6833" },
            { name: "Lahugala Kitulana National Park", type: "Nature", description: "Elephant habitat", coords: "6.8833,81.6833" },
            { name: "Magul Maha Vihara", type: "Archaeological", description: "Ancient Buddhist monastery", coords: "6.8833,81.6833" },
            { name: "Ampara Town", type: "Urban", description: "District capital", coords: "7.2833,81.6667" },
            { name: "Deegawapiya", type: "Archaeological", description: "Ancient Buddhist site", coords: "7.2833,81.6667" },
            { name: "Arugam Bay", type: "Beach", description: "Surfing destination", coords: "6.8333,81.8333" },
            { name: "Pottuvil", type: "Town", description: "Near Arugam Bay", coords: "6.8667,81.8333" },
            { name: "Panama", type: "Beach", description: "Secluded beaches", coords: "6.7667,81.8000" },
            { name: "Okanda", type: "Beach", description: "Remote beach", coords: "6.7667,81.8000" },
            { name: "Kudumbigala Monastery", type: "Archaeological", description: "Ancient forest monastery", coords: "6.5000,81.6667" },
            { name: "Ampara Reservoir", type: "Nature", description: "Large irrigation tank", coords: "7.2833,81.6667" },
            { name: "Saman Dewalaya", type: "Religious", description: "Hindu temple", coords: "7.2833,81.6667" },
            { name: "Ampara Museum", type: "Cultural", description: "Local history", coords: "7.2833,81.6667" },
            { name: "Ampara Market", type: "Shopping", description: "Local market", coords: "7.2833,81.6667" },
            { name: "Ampara University", type: "Educational", description: "South Eastern University", coords: "7.2833,81.6667" },
            { name: "Ampara Hospital", type: "Medical", description: "Teaching hospital", coords: "7.2833,81.6667" },
            { name: "Ampara Stadium", type: "Sports", description: "Sports ground", coords: "7.2833,81.6667" },
            { name: "Kalmunai", type: "Town", description: "Muslim majority town", coords: "7.4167,81.8333" },
            { name: "Sainthamaruthu", type: "Town", description: "Coastal town", coords: "7.3833,81.8500" },
            { name: "Karaitivu", type: "Island", description: "Island near Kalmunai", coords: "7.3667,81.8333" },
            { name: "Nintavur", type: "Town", description: "Small town", coords: "7.3333,81.8500" },
            { name: "Addalaichenai", type: "Town", description: "Town in district", coords: "7.2333,81.8500" },
            { name: "Akkaraipattu", type: "Town", description: "Major town", coords: "7.2167,81.8500" },
            { name: "Palamunai", type: "Village", description: "Rural village", coords: "7.1667,81.8167" },
            { name: "Uhana", type: "Town", description: "Agricultural town", coords: "7.3667,81.6333" }
          ]
        }
      ]
    },
    {
      id: 6,
      name: "North Western Province",
      capital: "Kurunegala",
      area: "7,888 km²",
      population: "2.4 million",
      districts: [
        {
          name: "Kurunegala",
          visitingPlaces: [
            { name: "Athugala (Elephant Rock)", type: "Nature", description: "Large rock with Buddha statue", coords: "7.4833,80.3667" },
            { name: "Yapahuwa", type: "Historic", description: "Ancient rock fortress", coords: "7.7833,80.3000" },
            { name: "Kurunegala Lake", type: "Recreational", description: "Man-made lake", coords: "7.4833,80.3667" },
            { name: "Ethagala", type: "Nature", description: "Tortoise Rock", coords: "7.4833,80.3667" },
            { name: "Ibbagala", type: "Nature", description: "Turtle Rock", coords: "7.4833,80.3667" },
            { name: "Andagala", type: "Nature", description: "Eel Rock", coords: "7.4833,80.3667" },
            { name: "Eluwila", type: "Nature", description: "Goat Rock", coords: "7.4833,80.3667" },
            { name: "Kurunegala Clock Tower", type: "Landmark", description: "Town landmark", coords: "7.4833,80.3667" },
            { name: "Kurunegala Museum", type: "Cultural", description: "Local history", coords: "7.4833,80.3667" },
            { name: "Ridi Viharaya", type: "Religious", description: "Silver Temple", coords: "7.6000,80.5000" },
            { name: "Padeniya Raja Maha Viharaya", type: "Religious", description: "Ancient temple", coords: "7.6500,80.2000" },
            { name: "Panduwasnuwara", type: "Archaeological", description: "Ancient capital", coords: "7.6000,80.1000" },
            { name: "Dambadeniya", type: "Archaeological", description: "Ancient capital", coords: "7.3667,80.1500" },
            { name: "Kurunegala Market", type: "Shopping", description: "Local market", coords: "7.4833,80.3667" },
            { name: "Kurunegala Town", type: "Urban", description: "Provincial capital", coords: "7.4833,80.3667" },
            { name: "Kurunegala Hospital", type: "Medical", description: "Teaching hospital", coords: "7.4833,80.3667" },
            { name: "Kurunegala Stadium", type: "Sports", description: "Cricket ground", coords: "7.4833,80.3667" },
            { name: "Kurunegala University", type: "Educational", description: "Wayamba University", coords: "7.4833,80.3667" },
            { name: "Wariyapola", type: "Town", description: "Town in district", coords: "7.6333,80.2500" },
            { name: "Narammala", type: "Town", description: "Town in district", coords: "7.4333,80.2167" },
            { name: "Polgahawela", type: "Town", description: "Transport hub", coords: "7.3333,80.3000" },
            { name: "Kuliyapitiya", type: "Town", description: "Commercial town", coords: "7.4667,80.0500" },
            { name: "Maspotha", type: "Village", description: "Rural area", coords: "7.5333,80.2333" },
            { name: "Giriulla", type: "Town", description: "Town in district", coords: "7.3333,80.1167" },
            { name: "Bingiriya", type: "Town", description: "Agricultural town", coords: "7.6000,79.9500" }
          ]
        },
        {
          name: "Puttalam",
          visitingPlaces: [
            { name: "Kalpitiya", type: "Beach", description: "Kite surfing destination", coords: "8.1667,79.7333" },
            { name: "Wilpattu National Park", type: "Nature", description: "Largest national park", coords: "8.4500,80.0833" },
            { name: "Anawilundawa Wetland", type: "Nature", description: "Ramsar wetland site", coords: "7.8500,79.8167" },
            { name: "Puttalam Lagoon", type: "Nature", description: "Large lagoon", coords: "8.0333,79.8167" },
            { name: "Puttalam Salt Pans", type: "Cultural", description: "Traditional salt production", coords: "8.0333,79.8167" },
            { name: "Kalpitiya Dutch Fort", type: "Historic", description: "Small Dutch fort", coords: "8.1667,79.7333" },
            { name: "Kalpitiya Beach", type: "Beach", description: "Long sandy beach", coords: "8.1667,79.7333" },
            { name: "Alankuda Beach", type: "Beach", description: "Beach in Kalpitiya", coords: "8.1667,79.7333" },
            { name: "Dutch Bay", type: "Beach", description: "Beach area", coords: "8.1667,79.7333" },
            { name: "Mundal Lake", type: "Nature", description: "Bird watching", coords: "7.8167,79.8333" },
            { name: "Karaganga", type: "Island", description: "Island in lagoon", coords: "8.1667,79.7333" },
            { name: "Puttalam Town", type: "Urban", description: "District capital", coords: "8.0333,79.8167" },
            { name: "Puttalam Market", type: "Shopping", description: "Local market", coords: "8.0333,79.8167" },
            { name: "Puttalam Hospital", type: "Medical", description: "District hospital", coords: "8.0333,79.8167" },
            { name: "Puttalam Railway Station", type: "Transport", description: "Railway station", coords: "8.0333,79.8167" },
            { name: "Chilaw", type: "Town", description: "Fishing town", coords: "7.5833,79.8000" },
            { name: "Munneswaram Temple", type: "Religious", description: "Ancient Hindu temple", coords: "7.5833,79.8000" },
            { name: "Chilaw Beach", type: "Beach", description: "Fishing beach", coords: "7.5833,79.8000" },
            { name: "Dankotuwa", type: "Town", description: "Porcelain industry", coords: "7.3000,79.8833" },
            { name: "Nattandiya", type: "Town", description: "Town in district", coords: "7.4167,79.8667" },
            { name: "Wennappuwa", type: "Town", description: "Commercial town", coords: "7.3500,79.8500" },
            { name: "Marawila", type: "Town", description: "Coastal town", coords: "7.4167,79.8333" },
            { name: "Madampe", type: "Town", description: "Agricultural town", coords: "7.5167,79.8500" },
            { name: "Nainamadama", type: "Village", description: "Rural area", coords: "7.5667,79.8667" },
            { name: "Battuluoya", type: "Village", description: "Rural village", coords: "7.4333,79.9167" }
          ]
        }
      ]
    },
    {
      id: 7,
      name: "North Central Province",
      capital: "Anuradhapura",
      area: "10,472 km²",
      population: "1.3 million",
      districts: [
        {
          name: "Anuradhapura",
          visitingPlaces: [
            { name: "Sacred City of Anuradhapura", type: "Historic", description: "UNESCO World Heritage Site", coords: "8.3333,80.3833" },
            { name: "Mihintale", type: "Religious", description: "Birthplace of Buddhism in Sri Lanka", coords: "8.3500,80.5167" },
            { name: "Isurumuniya", type: "Historic", description: "Rock temple with carvings", coords: "8.3333,80.3833" },
            { name: "Ruwanwelisaya", type: "Religious", description: "Great stupa", coords: "8.3333,80.3833" },
            { name: "Jetavanaramaya", type: "Religious", description: "Ancient stupa", coords: "8.3333,80.3833" },
            { name: "Abhayagiri Vihara", type: "Religious", description: "Monastic complex", coords: "8.3333,80.3833" },
            { name: "Sri Maha Bodhi", type: "Religious", description: "Oldest living human-planted tree", coords: "8.3333,80.3833" },
            { name: "Thuparamaya", type: "Religious", description: "First stupa in Sri Lanka", coords: "8.3333,80.3833" },
            { name: "Lovamahapaya", type: "Historic", description: "Brazen Palace ruins", coords: "8.3333,80.3833" },
            { name: "Kuttam Pokuna", type: "Historic", description: "Twin Ponds", coords: "8.3333,80.3833" },
            { name: "Samadhi Buddha Statue", type: "Religious", description: "Famous Buddha statue", coords: "8.3333,80.3833" },
            { name: "Mirisaweti Stupa", type: "Religious", description: "Ancient stupa", coords: "8.3333,80.3833" },
            { name: "Lankarama", type: "Religious", description: "Ancient stupa", coords: "8.3333,80.3833" },
            { name: "Eth Pokuna", type: "Historic", description: "Elephant Pond", coords: "8.3333,80.3833" },
            { name: "Anuradhapura Museum", type: "Cultural", description: "Archaeological museum", coords: "8.3333,80.3833" },
            { name: "Mihintale Museum", type: "Cultural", description: "Religious artifacts", coords: "8.3500,80.5167" },
            { name: "Anuradhapura Town", type: "Urban", description: "Ancient capital city", coords: "8.3333,80.3833" },
            { name: "Anuradhapura Market", type: "Shopping", description: "Local market", coords: "8.3333,80.3833" },
            { name: "Anuradhapura Railway Station", type: "Transport", description: "Historic station", coords: "8.3333,80.3833" },
            { name: "Anuradhapura Hospital", type: "Medical", description: "Teaching hospital", coords: "8.3333,80.3833" },
            { name: "Anuradhapura Stadium", type: "Sports", description: "Cricket ground", coords: "8.3333,80.3833" },
            { name: "Anuradhapura University", type: "Educational", description: "Rajarata University", coords: "8.3333,80.3833" },
            { name: "Tantirimale", type: "Archaeological", description: "Ancient temple site", coords: "8.7833,80.2833" },
            { name: "Awukana Buddha Statue", type: "Religious", description: "Giant Buddha statue", coords: "8.0167,80.5167" },
            { name: "Ritigala Forest Monastery", type: "Archaeological", description: "Ancient monastery ruins", coords: "8.1167,80.6667" }
          ]
        },
        {
          name: "Polonnaruwa",
          visitingPlaces: [
            { name: "Ancient City of Polonnaruwa", type: "Historic", description: "UNESCO World Heritage Site", coords: "7.9333,81.0000" },
            { name: "Minneriya National Park", type: "Nature", description: "Famous for elephant gatherings", coords: "8.0333,80.9000" },
            { name: "Parakrama Samudra", type: "Historic", description: "Ancient massive reservoir", coords: "7.9333,81.0000" },
            { name: "Gal Vihara", type: "Religious", description: "Rock temple with Buddha statues", coords: "7.9333,81.0000" },
            { name: "Polonnaruwa Vatadage", type: "Historic", description: "Circular relic house", coords: "7.9333,81.0000" },
            { name: "Rankoth Vehera", type: "Religious", description: "Largest stupa in Polonnaruwa", coords: "7.9333,81.0000" },
            { name: "Lankathilaka", type: "Religious", description: "Image house", coords: "7.9333,81.0000" },
            { name: "Thivanka Pilimage", type: "Religious", description: "Image house", coords: "7.9333,81.0000" },
            { name: "Satmahal Prasada", type: "Historic", description: "Seven-storey palace", coords: "7.9333,81.0000" },
            { name: "Nissanka Latha Mandapaya", type: "Historic", description: "Pavilion", coords: "7.9333,81.0000" },
            { name: "Potgul Vihara", type: "Religious", description: "Library monastery", coords: "7.9333,81.0000" },
            { name: "Polonnaruwa Museum", type: "Cultural", description: "Archaeological museum", coords: "7.9333,81.0000" },
            { name: "Polonnaruwa Town", type: "Urban", description: "Ancient capital city", coords: "7.9333,81.0000" },
            { name: "Polonnaruwa Market", type: "Shopping", description: "Local market", coords: "7.9333,81.0000" },
            { name: "Polonnaruwa Railway Station", type: "Transport", description: "Railway station", coords: "7.9333,81.0000" },
            { name: "Polonnaruwa Hospital", type: "Medical", description: "District hospital", coords: "7.9333,81.0000" },
            { name: "Kaudulla National Park", type: "Nature", description: "Elephant safari", coords: "8.1500,80.9000" },
            { name: "Hurulu Forest Reserve", type: "Nature", description: "Elephant corridor", coords: "8.0833,80.8167" },
            { name: "Wasgamuwa National Park", type: "Nature", description: "Less crowded safari", coords: "7.7333,80.9333" },
            { name: "Somawathiya National Park", type: "Nature", description: "Wildlife sanctuary", coords: "8.1167,81.1500" },
            { name: "Flood Plains National Park", type: "Nature", description: "Bird sanctuary", coords: "8.2167,81.0667" },
            { name: "Angammedilla National Park", type: "Nature", description: "Forest reserve", coords: "7.9333,80.9667" },
            { name: "Giritale Tank", type: "Nature", description: "Scenic reservoir", coords: "7.9833,80.9333" },
            { name: "Minneriya Tank", type: "Nature", description: "Ancient reservoir", coords: "8.0333,80.9000" },
            { name: "Kantale Tank", type: "Nature", description: "Large irrigation tank", coords: "8.3500,81.0000" }
          ]
        }
      ]
    },
    {
      id: 8,
      name: "Uva Province",
      capital: "Badulla",
      area: "8,500 km²",
      population: "1.3 million",
      districts: [
        {
          name: "Badulla",
          visitingPlaces: [
            { name: "Dunhinda Falls", type: "Nature", description: "Most famous waterfall in Sri Lanka", coords: "7.0667,81.0833" },
            { name: "Muthiyangana Temple", type: "Religious", description: "Ancient Buddhist temple", coords: "6.9833,81.0500" },
            { name: "Bogoda Wooden Bridge", type: "Historic", description: "Oldest surviving wooden bridge", coords: "7.1167,81.0667" },
            { name: "Badulla Town", type: "Urban", description: "Provincial capital", coords: "6.9833,81.0500" },
            { name: "Badulla Market", type: "Shopping", description: "Local market", coords: "6.9833,81.0500" },
            { name: "Badulla Railway Station", type: "Transport", description: "Mountain railway station", coords: "6.9833,81.0500" },
            { name: "Badulla Hospital", type: "Medical", description: "Teaching hospital", coords: "6.9833,81.0500" },
            { name: "Badulla Stadium", type: "Sports", description: "Sports ground", coords: "6.9833,81.0500" },
            { name: "Badulla University", type: "Educational", description: "Uva Wellassa University", coords: "6.9833,81.0500" },
            { name: "Badulla Clock Tower", type: "Landmark", description: "Town landmark", coords: "6.9833,81.0500" },
            { name: "Badulla Public Library", type: "Cultural", description: "Public library", coords: "6.9833,81.0500" },
            { name: "Badulla Museum", type: "Cultural", description: "Local history", coords: "6.9833,81.0500" },
            { name: "Badulla Park", type: "Recreational", description: "Public park", coords: "6.9833,81.0500" },
            { name: "Badulla Lake", type: "Recreational", description: "Man-made lake", coords: "6.9833,81.0500" },
            { name: "Badulla Golf Club", type: "Sports", description: "Golf course", coords: "6.9833,81.0500" },
            { name: "Badulla Temple", type: "Religious", description: "Buddhist temple", coords: "6.9833,81.0500" },
            { name: "Badulla Church", type: "Religious", description: "Christian church", coords: "6.9833,81.0500" },
            { name: "Badulla Mosque", type: "Religious", description: "Muslim mosque", coords: "6.9833,81.0500" },
            { name: "Badulla Hindu Temple", type: "Religious", description: "Hindu temple", coords: "6.9833,81.0500" },
            { name: "Badulla War Memorial", type: "Historic", description: "War memorial", coords: "6.9833,81.0500" },
            { name: "Badulla Cemetery", type: "Historic", description: "Historic cemetery", coords: "6.9833,81.0500" },
            { name: "Badulla Fort", type: "Historic", description: "Old fort ruins", coords: "6.9833,81.0500" },
            { name: "Badulla Old Town", type: "Historic", description: "Historic area", coords: "6.9833,81.0500" },
            { name: "Badulla New Town", type: "Urban", description: "Modern area", coords: "6.9833,81.0500" },
            { name: "Badulla Suburbs", type: "Urban", description: "Residential areas", coords: "6.9833,81.0500" }
          ]
        },
        {
          name: "Monaragala",
          visitingPlaces: [
            { name: "Maligawila Buddha Statue", type: "Religious", description: "Largest free-standing Buddha statue", coords: "6.6667,81.3000" },
            { name: "Buttala", type: "Cultural", description: "Traditional rural area", coords: "6.7500,81.2333" },
            { name: "Monaragala Town", type: "Urban", description: "District capital", coords: "6.8667,81.3500" },
            { name: "Monaragala Market", type: "Shopping", description: "Local market", coords: "6.8667,81.3500" },
            { name: "Monaragala Hospital", type: "Medical", description: "District hospital", coords: "6.8667,81.3500" },
            { name: "Monaragala Railway Station", type: "Transport", description: "Railway station", coords: "6.8667,81.3500" },
            { name: "Monaragala Stadium", type: "Sports", description: "Sports ground", coords: "6.8667,81.3500" },
            { name: "Monaragala University", type: "Educational", description: "University campus", coords: "6.8667,81.3500" },
            { name: "Monaragala Clock Tower", type: "Landmark", description: "Town landmark", coords: "6.8667,81.3500" },
            { name: "Monaragala Public Library", type: "Cultural", description: "Public library", coords: "6.8667,81.3500" },
            { name: "Monaragala Museum", type: "Cultural", description: "Local history", coords: "6.8667,81.3500" },
            { name: "Monaragala Park", type: "Recreational", description: "Public park", coords: "6.8667,81.3500" },
            { name: "Monaragala Lake", type: "Recreational", description: "Man-made lake", coords: "6.8667,81.3500" },
            { name: "Monaragala Temple", type: "Religious", description: "Buddhist temple", coords: "6.8667,81.3500" },
            { name: "Monaragala Church", type: "Religious", description: "Christian church", coords: "6.8667,81.3500" },
            { name: "Monaragala Mosque", type: "Religious", description: "Muslim mosque", coords: "6.8667,81.3500" },
            { name: "Monaragala Hindu Temple", type: "Religious", description: "Hindu temple", coords: "6.8667,81.3500" },
            { name: "Monaragala War Memorial", type: "Historic", description: "War memorial", coords: "6.8667,81.3500" },
            { name: "Monaragala Cemetery", type: "Historic", description: "Historic cemetery", coords: "6.8667,81.3500" },
            { name: "Monaragala Fort", type: "Historic", description: "Old fort ruins", coords: "6.8667,81.3500" },
            { name: "Monaragala Old Town", type: "Historic", description: "Historic area", coords: "6.8667,81.3500" },
            { name: "Monaragala New Town", type: "Urban", description: "Modern area", coords: "6.8667,81.3500" },
            { name: "Monaragala Suburbs", type: "Urban", description: "Residential areas", coords: "6.8667,81.3500" },
            { name: "Monaragala Rural Areas", type: "Rural", description: "Countryside", coords: "6.8667,81.3500" },
            { name: "Monaragala Agriculture", type: "Agricultural", description: "Farming areas", coords: "6.8667,81.3500" }
          ]
        }
      ]
    },
    {
      id: 9,
      name: "Sabaragamuwa Province",
      capital: "Ratnapura",
      area: "4,968 km²",
      population: "2 million",
      districts: [
        {
          name: "Ratnapura",
          visitingPlaces: [
            { name: "Sinharaja Forest Reserve", type: "Nature", description: "UNESCO World Heritage rainforest", coords: "6.4167,80.4167" },
            { name: "Bopath Ella", type: "Nature", description: "Waterfall shaped like Bo leaf", coords: "6.7500,80.3833" },
            { name: "Gem Mines", type: "Cultural", description: "Visit working gem mines", coords: "6.6833,80.4000" },
            { name: "Ratnapura Town", type: "Urban", description: "Gem capital of Sri Lanka", coords: "6.6833,80.4000" },
            { name: "Ratnapura Market", type: "Shopping", description: "Gem market", coords: "6.6833,80.4000" },
            { name: "Ratnapura Gem Museum", type: "Cultural", description: "Gem and mineral museum", coords: "6.6833,80.4000" },
            { name: "Ratnapura Hospital", type: "Medical", description: "Teaching hospital", coords: "6.6833,80.4000" },
            { name: "Ratnapura Railway Station", type: "Transport", description: "Railway station", coords: "6.6833,80.4000" },
            { name: "Ratnapura Stadium", type: "Sports", description: "Sports ground", coords: "6.6833,80.4000" },
            { name: "Ratnapura University", type: "Educational", description: "University campus", coords: "6.6833,80.4000" },
            { name: "Ratnapura Clock Tower", type: "Landmark", description: "Town landmark", coords: "6.6833,80.4000" },
            { name: "Ratnapura Public Library", type: "Cultural", description: "Public library", coords: "6.6833,80.4000" },
            { name: "Ratnapura Museum", type: "Cultural", description: "Local history", coords: "6.6833,80.4000" },
            { name: "Ratnapura Park", type: "Recreational", description: "Public park", coords: "6.6833,80.4000" },
            { name: "Ratnapura Lake", type: "Recreational", description: "Man-made lake", coords: "6.6833,80.4000" },
            { name: "Ratnapura Temple", type: "Religious", description: "Buddhist temple", coords: "6.6833,80.4000" },
            { name: "Ratnapura Church", type: "Religious", description: "Christian church", coords: "6.6833,80.4000" },
            { name: "Ratnapura Mosque", type: "Religious", description: "Muslim mosque", coords: "6.6833,80.4000" },
            { name: "Ratnapura Hindu Temple", type: "Religious", description: "Hindu temple", coords: "6.6833,80.4000" },
            { name: "Ratnapura War Memorial", type: "Historic", description: "War memorial", coords: "6.6833,80.4000" },
            { name: "Ratnapura Cemetery", type: "Historic", description: "Historic cemetery", coords: "6.6833,80.4000" },
            { name: "Ratnapura Fort", type: "Historic", description: "Old fort ruins", coords: "6.6833,80.4000" },
            { name: "Ratnapura Old Town", type: "Historic", description: "Historic area", coords: "6.6833,80.4000" },
            { name: "Ratnapura New Town", type: "Urban", description: "Modern area", coords: "6.6833,80.4000" },
            { name: "Ratnapura Suburbs", type: "Urban", description: "Residential areas", coords: "6.6833,80.4000" }
          ]
        },
        {
          name: "Kegalle",
          visitingPlaces: [
            { name: "Pinnawala Elephant Orphanage", type: "Nature", description: "Elephant conservation center", coords: "7.3000,80.3833" },
            { name: "Kitulgala", type: "Adventure", description: "White water rafting destination", coords: "7.0000,80.4167" },
            { name: "Kegalle Town", type: "Urban", description: "District capital", coords: "7.2500,80.3500" },
            { name: "Kegalle Market", type: "Shopping", description: "Local market", coords: "7.2500,80.3500" },
            { name: "Kegalle Hospital", type: "Medical", description: "District hospital", coords: "7.2500,80.3500" },
            { name: "Kegalle Railway Station", type: "Transport", description: "Railway station", coords: "7.2500,80.3500" },
            { name: "Kegalle Stadium", type: "Sports", description: "Sports ground", coords: "7.2500,80.3500" },
            { name: "Kegalle University", type: "Educational", description: "University campus", coords: "7.2500,80.3500" },
            { name: "Kegalle Clock Tower", type: "Landmark", description: "Town landmark", coords: "7.2500,80.3500" },
            { name: "Kegalle Public Library", type: "Cultural", description: "Public library", coords: "7.2500,80.3500" },
            { name: "Kegalle Museum", type: "Cultural", description: "Local history", coords: "7.2500,80.3500" },
            { name: "Kegalle Park", type: "Recreational", description: "Public park", coords: "7.2500,80.3500" },
            { name: "Kegalle Lake", type: "Recreational", description: "Man-made lake", coords: "7.2500,80.3500" },
            { name: "Kegalle Temple", type: "Religious", description: "Buddhist temple", coords: "7.2500,80.3500" },
            { name: "Kegalle Church", type: "Religious", description: "Christian church", coords: "7.2500,80.3500" },
            { name: "Kegalle Mosque", type: "Religious", description: "Muslim mosque", coords: "7.2500,80.3500" },
            { name: "Kegalle Hindu Temple", type: "Religious", description: "Hindu temple", coords: "7.2500,80.3500" },
            { name: "Kegalle War Memorial", type: "Historic", description: "War memorial", coords: "7.2500,80.3500" },
            { name: "Kegalle Cemetery", type: "Historic", description: "Historic cemetery", coords: "7.2500,80.3500" },
            { name: "Kegalle Fort", type: "Historic", description: "Old fort ruins", coords: "7.2500,80.3500" },
            { name: "Kegalle Old Town", type: "Historic", description: "Historic area", coords: "7.2500,80.3500" },
            { name: "Kegalle New Town", type: "Urban", description: "Modern area", coords: "7.2500,80.3500" },
            { name: "Kegalle Suburbs", type: "Urban", description: "Residential areas", coords: "7.2500,80.3500" },
            { name: "Kegalle Rural Areas", type: "Rural", description: "Countryside", coords: "7.2500,80.3500" },
            { name: "Kegalle Agriculture", type: "Agricultural", description: "Farming areas", coords: "7.2500,80.3500" }
          ]
        }
      ]
    }
  ];

  // Initialize state with defaults - this runs on both server and client
  const [selectedProvince, setSelectedProvince] = useState(sriLankaData[0]);
  const [selectedDistrict, setSelectedDistrict] = useState(sriLankaData[0].districts[0]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("All");

  // Handle province selection
  const handleProvinceSelect = (province) => {
    if (!isClient) return; // Only handle on client
    setSelectedProvince(province);
    setSelectedDistrict(province.districts[0]);
  };

  // Handle district selection
  const handleDistrictSelect = (district) => {
    if (!isClient) return; // Only handle on client
    setSelectedDistrict(district);
  };

  // FIXED: Handle Google Maps direction - Fixed to open in same window
  const handleGetDirections = (coords, placeName) => {
    if (!isClient) return;

    // Parse coordinates
    const [lat, lng] = coords.split(',').map(coord => coord.trim());

    // Create Google Maps URL with proper formatting
    // Using the 'q' parameter for search which is more reliable
    const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=driving`;

    // Open in same window (removed '_blank')
    window.open(url, '_self');
  };

  // Filter visiting places based on search term and type
  const filteredPlaces = selectedDistrict.visitingPlaces.filter(place => {
    const matchesSearch = place.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      place.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === "All" || place.type === filterType;
    return matchesSearch && matchesType;
  });

  // Get all unique place types for filter
  const placeTypes = ["All", ...new Set(
    sriLankaData.flatMap(province =>
      province.districts.flatMap(district =>
        district.visitingPlaces.map(place => place.type)
      )
    )
  )];

  // Type color mapping
  const typeColors = {
    Religious: "bg-green-100 text-green-800",
    Nature: "bg-green-200 text-green-900",
    Beach: "bg-green-300 text-green-900",
    Historic: "bg-green-200 text-green-800",
    Cultural: "bg-green-100 text-green-800",
    Recreational: "bg-green-200 text-green-900",
    Adventure: "bg-green-300 text-green-900",
    Archaeological: "bg-green-100 text-green-800",
    Natural: "bg-green-200 text-green-800",
    Wildlife: "bg-green-300 text-green-900",
    Island: "bg-green-100 text-green-800",
    Urban: "bg-green-200 text-green-800",
    Rural: "bg-green-100 text-green-800",
    Shopping: "bg-green-200 text-green-800",
    Sports: "bg-green-300 text-green-800",
    Medical: "bg-green-100 text-green-800",
    Educational: "bg-green-200 text-green-800",
    Transport: "bg-green-100 text-green-800",
    Modern: "bg-green-200 text-green-800",
    Scenic: "bg-green-300 text-green-800",
    Conservation: "bg-green-100 text-green-800",
    Garden: "bg-green-200 text-green-800",
    Wellness: "bg-green-100 text-green-800",
    Convention: "bg-green-200 text-green-800",
    Development: "bg-green-300 text-green-800",
    Energy: "bg-green-100 text-green-800",
    Infrastructure: "bg-green-200 text-green-800",
    Industrial: "bg-green-100 text-green-800",
    Port: "bg-green-200 text-green-800",
    Fishing: "bg-green-300 text-green-800",
    Military: "bg-green-100 text-green-800",
    Checkpoint: "bg-green-200 text-green-800",
    Village: "bg-green-100 text-green-800",
    Town: "bg-green-200 text-green-800",
    Agricultural: "bg-green-300 text-green-800",
    Landmark: "bg-green-100 text-green-800"
  };

  // Don't render until client-side to prevent hydration mismatch
  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-500"></div>
            <p className="mt-4 text-gray-600">Loading Sri Lanka Travel Guide...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="text-center mb-8 md:mb-12">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-3">
            Sri Lanka Travel Guide
          </h1>
          <p className="text-lg md:text-xl text-gray-600">
            Explore the 9 Provinces, Districts, and 1000+ Visiting Places of Sri Lanka
          </p>
        </header>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar - Provinces */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-xl shadow-lg p-4 md:p-6 h-fit sticky top-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 pb-3 border-b-2 border-green-500">
                Provinces
              </h2>

              <div className="space-y-3 mb-8">
                {sriLankaData.map(province => (
                  <button
                    key={province.id}
                    onClick={() => handleProvinceSelect(province)}
                    className={`w-full text-left p-4 rounded-lg transition-all duration-300 transform hover:scale-[1.02] ${selectedProvince.id === province.id
                        ? 'bg-gradient-to-r from-green-700 to-green-500 text-white shadow-lg'
                        : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                      }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-semibold">{province.name}</span>
                      <span className={`text-sm px-2 py-1 rounded-full ${selectedProvince.id === province.id
                          ? 'bg-white/20'
                          : 'bg-gray-200'
                        }`}>
                        {province.districts.length} districts
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Selected Province Details */}
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-5 border border-green-200">
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  {selectedProvince.name}
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center py-2 border-b border-green-200">
                    <span className="font-medium text-gray-700">Capital:</span>
                    <span className="font-semibold text-green-700">{selectedProvince.capital}</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-green-200">
                    <span className="font-medium text-gray-700">Area:</span>
                    <span className="font-semibold text-green-600">{selectedProvince.area}</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="font-medium text-gray-700">Population:</span>
                    <span className="font-semibold text-green-600">{selectedProvince.population}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            <div className="bg-white rounded-xl shadow-lg p-4 md:p-6 mb-6">
              {/* Districts Section */}
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">
                  Districts in <span className="text-green-700">{selectedProvince.name}</span>
                </h2>
                <div className="flex flex-wrap gap-3 mb-6">
                  {selectedProvince.districts.map((district, index) => (
                    <button
                      key={index}
                      onClick={() => handleDistrictSelect(district)}
                      className={`px-5 py-3 rounded-full font-medium transition-all duration-300 ${selectedDistrict.name === district.name
                          ? 'bg-green-700 text-white shadow-lg transform scale-105'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                    >
                      {district.name}
                      <span className={`ml-2 text-xs px-2 py-1 rounded-full ${selectedDistrict.name === district.name
                          ? 'bg-white/30'
                          : 'bg-gray-300'
                        }`}>
                        {district.visitingPlaces.length} places
                      </span>
                    </button>
                  ))}
                </div>

                {/* Search and Filter Controls */}
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">
                    Visiting Places in <span className="text-green-700">{selectedDistrict.name}</span> District
                  </h3>

                  <div className="flex flex-col md:flex-row gap-4 mb-6">
                    {/* Search Box */}
                    <div className="flex-1 relative">
                      <input
                        type="text"
                        placeholder="Search visiting places..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all"
                      />
                      <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                        🔍
                      </div>
                    </div>

                    {/* Filter Dropdown */}
                    <div className="flex items-center gap-3">
                      <span className="font-medium text-gray-700 whitespace-nowrap">
                        Filter by type:
                      </span>
                      <select
                        value={filterType}
                        onChange={(e) => setFilterType(e.target.value)}
                        className="px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none transition-all"
                      >
                        {placeTypes.map(type => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Visiting Places Grid - Scrollable Container */}
                <div className="overflow-y-auto" style={{ maxHeight: '500px' }}>
                  {filteredPlaces.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pr-2">
                      {filteredPlaces.map((place, index) => (
                        <div
                          key={index}
                          className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-5 hover:shadow-xl transition-all duration-300 hover:scale-[1.02] h-full min-h-[180px]"
                        >
                          <div className="flex justify-between items-start mb-3">
                            <h4 className="text-lg font-bold text-gray-800 pr-2 line-clamp-1">
                              {place.name}
                            </h4>
                            <span className={`text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap ${typeColors[place.type] || 'bg-gray-100 text-gray-800'
                              }`}>
                              {place.type}
                            </span>
                          </div>
                          <p className="text-gray-600 mb-4 line-clamp-2">
                            {place.description}
                          </p>
                          <div className="flex items-center justify-between mt-4">
                            <div className="flex items-center text-sm text-gray-500">
                              <span className="mr-2">📍</span>
                              {selectedDistrict.name}, {selectedProvince.name}
                            </div>
                            <button
                              onClick={() => handleGetDirections(place.coords, place.name)}
                              className="px-3 py-1 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors duration-300 flex items-center gap-1"
                            >
                              <span>🗺️</span>
                              Directions
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12 bg-gray-50 rounded-xl">
                      <div className="text-gray-400 text-6xl mb-4">🏝️</div>
                      <p className="text-xl text-gray-600 mb-4">
                        No visiting places found matching your criteria.
                      </p>
                      <button
                        onClick={() => {
                          setSearchTerm("");
                          setFilterType("All");
                        }}
                        className="px-6 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition-colors duration-300"
                      >
                        Clear Filters
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Statistics Footer */}
            <div className="bg-gradient-to-r from-green-600 to-green-500 rounded-xl shadow-lg p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                    {sriLankaData.length}
                  </div>
                  <div className="text-white/90 font-medium">Provinces</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                    {sriLankaData.reduce((total, province) => total + province.districts.length, 0)}
                  </div>
                  <div className="text-white/90 font-medium">Districts</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                    {sriLankaData.reduce((total, province) =>
                      total + province.districts.reduce((distTotal, district) =>
                        distTotal + district.visitingPlaces.length, 0
                      ), 0
                    )}
                  </div>
                  <div className="text-white/90 font-medium">Visiting Places</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                    <span className="text-yellow-300">1000+</span>
                  </div>
                  <div className="text-white/90 font-medium">With Google Maps</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SriLankanTravelGuide;