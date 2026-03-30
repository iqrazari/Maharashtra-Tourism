/**
 * Per-place visitor tips for Maha Serene modal.
 * Static demo content — verify timings and rules before travel.
 */
(function () {
  "use strict";

  const placeGuides = {
    ratnagiri: {
      title: "Ratnagiri",
      address:
        "Ratnagiri city (district headquarters), Konkan coast, Maharashtra 415612, India — beaches and forts spread along the coast; use maps for Bhatye Beach, Ratnadurg Fort, or Thibaw Palace.",
      bestTime:
        "November–February: pleasant for beaches and forts. March–June: Alphonso (Hapus) season—great for orchards and mango treats. Monsoon: lush and dramatic; watch coastal swell and road alerts.",
      spots: [
        "Bhatye Beach & Mandvi Beach — wide sand and evening breezes",
        "Ratnadurg (Ratnagiri Fort) — sea-facing ramparts and lighthouse area",
        "Thibaw Palace — colonial-era palace with local history",
        "Pandre Samudra, cliff walks, and small gardens along the coast",
        "Day trip: Ganpatipule or Jaigad Fort & Jaigad lighthouse",
      ],
      food: [
        "Malvani seafood — surmai, bangda, prawn curries with sol kadhi",
        "Kombdi vade, bhakri–zhunka, and kokum-based drinks",
        "Seasonal Alphonso in summer months; try aamras if available",
      ],
      dontMiss:
        "A calm sunrise or sunset from the fort belt, a slow evening on Bhatye, and checking tide/local flags before swimming.",
    },
    ganpatipule: {
      title: "Ganpatipule",
      address:
        "Swayambhu Ganpati Temple & Ganpatipule Beach, Ganpatipule, Taluka Ratnagiri, District Ratnagiri, Maharashtra 415615, India.",
      bestTime:
        "October–March for clear skies and calm seas. Weekdays feel quieter than holiday weekends. Monsoon is green but sea can be rough—follow local safety signs.",
      spots: [
        "Swayambhu Ganpati Temple — cliff-side shrine facing the Arabian Sea",
        "Ganpatipule Beach — long sweep of sand south of the temple",
        "Prachin Konkan Museum — open-air glimpse of coastal life and crafts",
        "Malgund village & creek walks nearby",
      ],
      food: [
        "Temple-area prasad and simple vegetarian meals",
        "Malvani fish thali and sol kadhi at homestays and beach shacks",
        "Fresh coconut water and seasonal fruit from local vendors",
      ],
      dontMiss:
        "Circumambulating the temple path (if open), respecting dress codes at the shrine, and keeping the beach clean.",
    },
    tarkarli: {
      title: "Tarkarli (Malvan)",
      address:
        "Tarkarli Beach & backwaters area, Taluka Malvan, District Sindhudurg, Maharashtra 416606, India — boats to Sindhudurg Fort usually leave from Malvan jetty.",
      bestTime:
        "November–May for snorkelling/scuba windows and clearer water. Avoid rough-sea days; operators cancel for safety—always a good sign.",
      spots: [
        "Tarkarli beach & backwaters — sand, casuarina shade, and boat rides",
        "Sindhudurg Fort (sea fort) — short boat hop from Malvan",
        "Devbagh sangam — where the Karli river meets the sea",
        "Rock garden & Malvan town market for dry fish and spices",
      ],
      food: [
        "Malvani surmai fry, tisrya (clams), and sol kadhi",
        "Kombdi vade and kokum sarbat",
        "Sol kadhi with every meal — classic Konkan reset",
      ],
      dontMiss:
        "A boat timing that matches tides for Sindhudurg, carrying cash in small towns, and booking water activities only with licensed operators.",
    },
    mahabaleshwar: {
      title: "Mahabaleshwar",
      address:
        "Mahabaleshwar hill station, District Satara, Maharashtra 412806, India — main market and Venna Lake lie within the town limits.",
      bestTime:
        "March–June for strawberries and clear viewpoints. Monsoon for mist and waterfalls—roads can be foggy. October–February is crisp and popular—book stays early.",
      spots: [
        "Arthur’s Seat, Wilson Point, and Elephant’s Head for Sahyadri views",
        "Venna Lake — boats and easy family walks",
        "Mapro / local gardens and strawberry farms (seasonal)",
        "Pratapgad Fort as a longer day trip",
      ],
      food: [
        "Strawberries with cream in season; mulberry and corn on the road",
        "Pure veg thalis and poha at old-market cafés",
        "Corn patties and hot chai at viewpoint stalls",
      ],
      dontMiss:
        "Layered clothing for sudden mist, carrying water on viewpoint hops, and starting early to beat bus crowds at famous points.",
    },
    matheran: {
      title: "Matheran",
      address:
        "Matheran hill station (motor-vehicle-free zone), Taluka Matheran, District Raigad, Maharashtra 410102, India — access via Neral toy train or shared taxi to Dasturi Naka.",
      bestTime:
        "Post-monsoon to winter (October–February) for clearest valley views. Monsoon is misty and romantic but paths get slick. Avoid peak afternoons in summer without shade plans.",
      spots: [
        "Panorama Point, Louisa Point, and One Tree Hill for vistas",
        "Neral–Matheran toy train (when running) or shared van to the motor-ban point",
        "Red-soil forest paths — no cars, only walkers, horses, and hand carts",
        "Little markets for chikki, fudge, and leather goods",
      ],
      food: [
        "Brittle chikki, chocolate fudge, and vada pav at the bazaar",
        "Simple Punjabi / Gujarati thalis at old hotels",
        "Strawberry with cream when in season",
      ],
      dontMiss:
        "Sturdy shoes for uneven mud paths, carrying light for evening walks, and respecting the no-vehicle peace—it's the whole point.",
    },
    lonavala: {
      title: "Lonavala–Khandala",
      address:
        "Lonavala & Khandala ghat towns, Pune district (Lonavala MH 410401) — viewpoints (Tiger’s Leap, Lion’s Point, etc.) lie along the Old Mumbai–Pune Highway (NH48) and link roads; Karla Caves: Karla, Lonavala 410405.",
      bestTime:
        "Monsoon for fog and waterfalls (check landslide alerts). October–February for hiking and clear shots of the ghats. Weekends are crowded year-round—arrive early.",
      spots: [
        "Tiger’s Leap, Lion’s Point, Rajmachi viewpoint belt",
        "Karla & Bhaja caves (ancient Buddhist rock-cut) nearby",
        "Bhushi Dam area in monsoon — follow safety barriers",
        "Local chikki shops and small lakeside picnic corners",
      ],
      food: [
        "Chikki, fudge, and vada pav — the highway classics",
        "Hot masala chai at viewpoint stalls",
        "Pune-style misal if you hop to the city side",
      ],
      dontMiss:
        "Never crossing safety chains at dams/cliffs, carrying rain layers in monsoon, and parking patience on Mumbai–Pune weekends.",
    },
    raigad: {
      title: "Raigad Fort",
      bestTime:
        "October–March for safer treks and clearer ridges. Start early morning in any season to avoid heat on stone steps. Monsoon treks are for experienced hikers only—slippery and windy.",
      spots: [
        "Maha Darwaja and the royal quarters ruins",
        "Takmak Tok viewpoint — dramatic drop (stay behind rails)",
        "Ropeway or long stair trek — choose based on fitness",
        "Samadhi area and open plateau walks with wind in your face",
      ],
      food: [
        "Simple meals at base villages before the climb",
        "Carry water and dry snacks — limited options on top",
        "After descent: zunka–bhakri homes nearby if you ask locals",
      ],
      dontMiss:
        "Sturdy footwear, sun cover, and respecting the fort as a heritage site—no litter, no risky selfies beyond barriers.",
    },
    ajanta: {
      title: "Ajanta Caves",
      address:
        "Ajanta Caves (UNESCO World Heritage Site), Phardapur, Taluka Soygaon, District Aurangabad (Chhatrapati Sambhajinagar), Maharashtra 431118, India — visitor parking and shuttle from the highway approach.",
      bestTime:
        "November–February for cooler walks in the gorge. Arrive near opening hour for softer light inside caves (flash is usually banned—respect rules).",
      spots: [
        "Caves 1, 2, 16, 17, 26 for painting and sculpture highlights",
        "Viewpoint across the Waghora gorge for the classic crescent shot",
        "Ajanta visitor centre and shuttle approach road",
        "Pair with Aurangabad stay for a relaxed pace",
      ],
      food: [
        "Simple meals at MTDC / town restaurants in Aurangabad",
        "Hyderabadi biryani influence in city eateries",
        "Carry water for the climb between cave clusters",
      ],
      dontMiss:
        "Silence inside caves, no flash photography where prohibited, and hiring a licensed guide if you want deeper art history context.",
    },
    ellora: {
      title: "Ellora Caves",
      address:
        "Ellora Caves (UNESCO World Heritage Site), Verul, Taluka Khultabad, District Aurangabad (Chhatrapati Sambhajinagar), Maharashtra 431102, India — main monument complex off Ellora Road (NH52).",
      bestTime:
        "Cooler months for long walks on the basalt slope. Mornings beat tour-bus peaks. Allow half a day minimum—Kailasa alone deserves unhurried time.",
      spots: [
        "Cave 16 — Kailasa Temple, the monolithic showpiece",
        "Buddhist and Jain wings — quieter wings with fine detail",
        "Daulatabad Fort nearby for a second day of climbing",
        "Grishneshwar Jyotirlinga (dress modestly) if you include pilgrimage stops",
      ],
      food: [
        "Aurangabad street rolls (naan khalija) and city thalis",
        "Sweet shops for jalebi and seasonal ladoos",
        "Hydration on site—open terrain heats up fast",
      ],
      dontMiss:
        "Flat shoes with grip, sun hat, and pacing yourself—Ellora is a marathon of stairways, not a sprint.",
    },
    mumbai: {
      title: "Mumbai",
      address:
        "Gateway of India, Apollo Bunder, Colaba, Mumbai, Maharashtra 400001, India — Marine Drive runs along Netaji Subhash Chandra Bose Road; Chhatrapati Shivaji Maharaj Terminus (CSMT): Fort, Mumbai 400001.",
      bestTime:
        "October–March for humidity relief and outdoor walks. Monsoon has drama but flooding happens—check local alerts. Evenings year-round are lively by the sea.",
      spots: [
        "Gateway of India, Colaba causeway, and Chhatrapati Shivaji Maharaj Vastu Sangrahalaya (museum)",
        "Marine Drive & Worli Sea Face for skyline walks",
        "Elephanta caves (ferry from Gateway) or Sanjay Gandhi NP for contrast",
        "Bandra–Worli Sea Link views and Bandstand evening breeze",
      ],
      food: [
        "Vada pav, misal, kanda bhaji, and Irani café brun maska",
        "Coastal seafood in Fort/Matunga pockets; Parsi cafés for berry pulao",
        "Late-night bun maska and chai after a show",
      ],
      dontMiss:
        "Local trains if you want speed—avoid rush hour first-timers’ mistakes; app cabs for comfort; respect ‘queue culture’ at ticket windows.",
    },
    pune: {
      title: "Pune",
      address:
        "Shaniwar Wada, Shaniwar Peth, Pune, Maharashtra 411030, India — Dagdusheth Halwai Ganpati: Ganpati Bhavan, Budhwar Peth, Pune 411002; FC Road / JM Road: Shivajinagar area.",
      bestTime:
        "July–February for outdoor cafés and ghats trips; summer is hot but evenings still buzz. Ganesh festival (dates vary) is electric if you enjoy crowds.",
      spots: [
        "Shaniwar Wada facade, Dagdusheth Halwai Ganpati, and old Peth lanes",
        "Osho Garden / Koregaon Park cafés for a slower afternoon",
        "Day trips: Sinhagad, Lavasa road viewpoints, or Mulshi backwaters",
        "FC Road & JM Road for food walks",
      ],
      food: [
        "Misal pav, sabudana khichdi, and bedekar misal-level debates",
        "Bakarwadi, mastani shakes, and thali joints",
        "Student-area rolls and cold coffee",
      ],
      dontMiss:
        "Two-wheeler traffic awareness, carrying cash in old markets, and booking fort treks with sunrise timing in winter.",
    },
    aurangabad: {
      title: "Aurangabad",
      address:
        "Bibi Ka Maqbara, Begumpura, Aurangabad (Chhatrapati Sambhajinagar), Maharashtra 431004, India — city centre for cave trip staging; airport: Chikkalthana, Aurangabad 431006.",
      bestTime:
        "October–March for cave days without scorching heat. Keep Ajanta and Ellora on separate days if possible—each deserves rest after walking.",
      spots: [
        "Bibi Ka Maqbara — the Deccan’s marble homage at dawn or dusk light",
        "Panchakki and Aurangabad caves in town",
        "Weaving shops for Himroo shawls and silver inlay work",
        "Hub for Ajanta, Ellora, and Daulatabad loops",
      ],
      food: [
        "Naan khalija, tahri, and mutton preparations in old-city pockets",
        "Sweet lassi and jalebi breakfasts",
        "Simple veg thalis before long drives to caves",
      ],
      dontMiss:
        "Early starts for cave shuttles, respectful dress at mausoleum sites, and confirming monument hours on official sites.",
    },
    kaas: {
      title: "Kaas Plateau",
      address:
        "Kaas Plateau of Flowers (Kaas Pathar), near Kaas village, Taluka Javali, District Satara, Maharashtra 415013, India — reserve entry is near the plateau access gates; Satara town is ~25 km away for supplies.",
      bestTime:
        "Late monsoon bloom window (roughly August–September peak for flowers—confirm yearly updates). Weekdays beat weekend traffic. Entry caps apply—book/check local forest rules.",
      spots: [
        "Kaas Pathar plateau boardwalks among seasonal blooms",
        "Kaas Lake and surrounding grasslands (stay on marked paths)",
        "Thoseghar Waterfalls as a combined Satara district day",
        "Nearby Bamnoli boating on calm days",
      ],
      food: [
        "Pack snacks and water—limited services on the plateau",
        "Satara town misal and bhakri meals after the visit",
        "Seasonal corn and chai from licensed stalls only",
      ],
      dontMiss:
        "No stepping on flowers, carry out all trash, and obey photography drones rules—this ecosystem is fragile.",
    },
    bhandardara: {
      title: "Bhandardara",
      address:
        "Bhandardara (Arthur Lake / Wilson Dam area), Taluka Akole, District Ahmednagar (Ahilyanagar), Maharashtra 422604, India — dam and lake viewpoints near Shendi / Bhandardara village; Randha Falls on the Pravara river nearby.",
      bestTime:
        "Post-monsoon to winter for full lakes and firefly season buzz (roughly pre-monsoon weeks—confirm locally). Monsoon has roaring falls; roads need caution.",
      spots: [
        "Arthur Lake and Wilson Dam viewpoints",
        "Randha Falls and Umbrella Falls in flow season",
        "Ratangad and Harishchandragad trailheads for trekkers",
        "Firefly walks in season with responsible local groups",
      ],
      food: [
        "Village homestay meals — simple varan bhaat and pitla bhakri",
        "Hot tea after a damp trek",
        "Carry energy bars if you’re hiking long",
      ],
      dontMiss:
        "Headlamps for dark village paths, warm layers at night, and never swimming in unmarked reservoir zones.",
    },
    sgnp: {
      title: "Sanjay Gandhi National Park",
      address:
        "Sanjay Gandhi National Park (Borivali National Park), Western Express Highway, Borivali East, Mumbai, Maharashtra 400066, India — main Borivali gate for Kanheri Caves and core forest access.",
      bestTime:
        "Early mornings year-round for birds and quieter trails. Monsoon is lush but leeches and mud appear—dress for it. Avoid midday summer heat deep in the forest.",
      spots: [
        "Kanheri Caves — Buddhist rock-cut halls with forest approach",
        "Lion & tiger safari (book official slots) if you want a curated ride",
        "Shilonda Trail and other marked paths for walkers",
        "Vihar Lake viewpoints from permitted areas only",
      ],
      food: [
        "Eat before entry or at approved canteens — limited inside",
        "Borivali / Kandivali street snacks after exit",
        "Carry sealed water bottles; avoid feeding wildlife",
      ],
      dontMiss:
        "Staying on marked trails, no plastic litter, and remembering leopards are real—don’t wander at dusk alone.",
    },
  };

  function renderList(items) {
    if (!items || !items.length) return "";
    const lis = items.map(function (t) {
      const div = document.createElement("div");
      div.textContent = t;
      return "<li>" + div.innerHTML + "</li>";
    });
    return '<ul class="place-guide-list mb-0">' + lis.join("") + "</ul>";
  }

  function fillModal(key) {
    const g = placeGuides[key];
    const titleEl = document.getElementById("placeGuideModalLabel");
    const bodyEl = document.getElementById("placeGuideModalBody");
    if (!g || !titleEl || !bodyEl) {
      if (titleEl) titleEl.textContent = "Guide";
      if (bodyEl)
        bodyEl.innerHTML =
          '<p class="text-quiet mb-0">No local guide is available for this card yet.</p>';
      return;
    }
    titleEl.textContent = g.title;
    const addressBlock =
      g.address &&
      '<section class="place-guide-block mb-4">' +
        '<h3 class="place-guide-heading">Address</h3>' +
        '<p class="mb-0 place-guide-address">' +
        escapeHtml(g.address) +
        "</p></section>";

    bodyEl.innerHTML =
      '<p class="text-quiet mb-4">Demo tips only — double-check timings, bookings, and safety rules before you travel.</p>' +
      (addressBlock || "") +
      '<section class="place-guide-block mb-4">' +
      '<h3 class="place-guide-heading">Best time to visit</h3>' +
      "<p class=\"mb-0\">" +
      escapeHtml(g.bestTime) +
      "</p></section>" +
      '<section class="place-guide-block mb-4">' +
      '<h3 class="place-guide-heading">Places to explore</h3>' +
      renderList(g.spots) +
      "</section>" +
      '<section class="place-guide-block mb-4">' +
      '<h3 class="place-guide-heading">Food to try</h3>' +
      renderList(g.food) +
      "</section>" +
      '<section class="place-guide-block">' +
      '<h3 class="place-guide-heading">Don’t miss</h3>' +
      "<p class=\"mb-0\">" +
      escapeHtml(g.dontMiss) +
      "</p></section>";
  }

  function escapeHtml(s) {
    const d = document.createElement("div");
    d.textContent = s;
    return d.innerHTML;
  }

  const modalEl = document.getElementById("placeGuideModal");

  function closeGuide() {
    if (!modalEl) return;
    modalEl.classList.remove("is-open");
    modalEl.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function openGuide(key) {
    fillModal(key);
    if (!modalEl) return;
    modalEl.classList.add("is-open");
    modalEl.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    const closeBtn = modalEl.querySelector(".modal-shell__close");
    if (closeBtn) closeBtn.focus();
  }

  if (modalEl) {
    modalEl.querySelectorAll("[data-modal-close]").forEach(function (el) {
      el.addEventListener("click", closeGuide);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modalEl.classList.contains("is-open")) closeGuide();
    });
    document.querySelectorAll("button[data-place]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openGuide(btn.getAttribute("data-place"));
      });
    });
  }
})();
