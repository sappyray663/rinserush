/* Dummy data, used only when the shared database is unavailable (e.g. opened as a plain file). */
window.RR_SEED = {
 "users": [
  {
   "id": "u_admin",
   "role": "admin",
   "name": "Riya Kapoor",
   "email": "admin@rinserush.in",
   "password": "admin123",
   "phone": "98100 11223",
   "address": "RinseRush HQ, Udyog Vihar Phase 4, Gurugram",
   "active": true,
   "createdAt": "2025-01-05T09:00:00+05:30"
  },
  {
   "id": "c_priya",
   "role": "customer",
   "name": "Priya Sharma",
   "email": "priya@demo.in",
   "password": "demo123",
   "phone": "98110 23456",
   "address": "B-42, Sushant Lok 1, Gurugram",
   "active": true,
   "createdAt": "2025-02-20T11:10:00+05:30"
  },
  {
   "id": "c_rohan",
   "role": "customer",
   "name": "Rohan Mehta",
   "email": "rohan@demo.in",
   "password": "demo123",
   "phone": "99580 44120",
   "address": "Flat 1203, Tower C, DLF Park Place, Gurugram",
   "active": true,
   "createdAt": "2025-04-02T18:25:00+05:30"
  },
  {
   "id": "c_ananya",
   "role": "customer",
   "name": "Ananya Iyer",
   "email": "ananya@demo.in",
   "password": "demo123",
   "phone": "97170 65401",
   "address": "House 77, Sector 15 Part 2, Gurugram",
   "active": true,
   "createdAt": "2025-08-14T09:40:00+05:30"
  },
  {
   "id": "c_kabir",
   "role": "customer",
   "name": "Kabir Singh",
   "email": "kabir@demo.in",
   "password": "demo123",
   "phone": "98731 90087",
   "address": "Flat 504, Sector 56, Gurugram",
   "active": true,
   "createdAt": "2026-03-01T20:05:00+05:30"
  },
  {
   "id": "p_fresh",
   "role": "partner",
   "name": "Vikram Yadav",
   "hub": "FreshFold Laundry",
   "area": "Sector 14 & Sushant Lok",
   "email": "freshfold@demo.in",
   "password": "demo123",
   "phone": "98990 12001",
   "address": "SCO 21, Sector 14 Market, Gurugram",
   "active": true,
   "createdAt": "2025-01-12T10:00:00+05:30"
  },
  {
   "id": "p_spark",
   "role": "partner",
   "name": "Neha Arora",
   "hub": "Spark Clean Hub",
   "area": "DLF Phase 1 – 3",
   "email": "spark@demo.in",
   "password": "demo123",
   "phone": "98990 12002",
   "address": "Shop 8, Galleria Market, DLF Phase 4, Gurugram",
   "active": true,
   "createdAt": "2025-03-03T10:00:00+05:30"
  },
  {
   "id": "p_urban",
   "role": "partner",
   "name": "Imran Khan",
   "hub": "Urban Wash Co.",
   "area": "Sohna Road",
   "email": "urbanwash@demo.in",
   "password": "demo123",
   "phone": "98990 12003",
   "address": "Plot 3, Sohna Road, Gurugram",
   "active": false,
   "createdAt": "2025-05-18T10:00:00+05:30"
  }
 ],
 "orders": [
  {
   "id": "o_001",
   "code": "RR250314-101",
   "customerId": "c_priya",
   "customerName": "Priya Sharma",
   "customerPhone": "98110 23456",
   "customerEmail": "priya@demo.in",
   "address": "B-42, Sushant Lok 1, Gurugram",
   "service": "wash_fold",
   "clothType": "Wool",
   "qty": 7,
   "notes": "",
   "pickupDate": "2025-03-14",
   "pickupSlot": "08:00 AM - 10:00 AM",
   "deliveryDate": "2025-03-16",
   "deliverySlot": "02:00 PM - 04:00 PM",
   "paymentMode": "UPI",
   "paymentStatus": "Paid",
   "base": 280,
   "gst": 50.4,
   "fee": 40,
   "total": 370.4,
   "status": "Delivered",
   "partnerId": "p_fresh",
   "partnerName": "FreshFold Laundry",
   "history": [
    {
     "status": "Placed",
     "at": "2025-03-14T10:19:00+05:30",
     "by": "customer"
    },
    {
     "status": "Picked Up",
     "at": "2025-03-14T12:19:00+05:30",
     "by": "partner"
    },
    {
     "status": "Washing",
     "at": "2025-03-15T14:19:00+05:30",
     "by": "partner"
    },
    {
     "status": "Out for Delivery",
     "at": "2025-03-15T16:19:00+05:30",
     "by": "partner"
    },
    {
     "status": "Delivered",
     "at": "2025-03-16T18:19:00+05:30",
     "by": "partner"
    }
   ],
   "review": {
    "rating": 4,
    "comment": "Silk saree handled with real care.",
    "at": "2025-03-16T21:10:00+05:30"
   },
   "complaint": null,
   "createdAt": "2025-03-14T10:19:00+05:30"
  },
  {
   "id": "o_002",
   "code": "RR250522-102",
   "customerId": "c_rohan",
   "customerName": "Rohan Mehta",
   "customerPhone": "99580 44120",
   "customerEmail": "rohan@demo.in",
   "address": "Flat 1203, Tower C, DLF Park Place, Gurugram",
   "service": "dry_clean",
   "clothType": "Wool",
   "qty": 4,
   "notes": "",
   "pickupDate": "2025-05-22",
   "pickupSlot": "10:00 AM - 12:00 PM",
   "deliveryDate": "2025-05-24",
   "deliverySlot": "05:00 PM - 07:00 PM",
   "paymentMode": "UPI",
   "paymentStatus": "Paid",
   "base": 600,
   "gst": 108,
   "fee": 40,
   "total": 748,
   "status": "Delivered",
   "partnerId": "p_spark",
   "partnerName": "Spark Clean Hub",
   "history": [
    {
     "status": "Placed",
     "at": "2025-05-22T11:03:00+05:30",
     "by": "customer"
    },
    {
     "status": "Picked Up",
     "at": "2025-05-22T13:03:00+05:30",
     "by": "partner"
    },
    {
     "status": "Washing",
     "at": "2025-05-23T15:03:00+05:30",
     "by": "partner"
    },
    {
     "status": "Out for Delivery",
     "at": "2025-05-23T17:03:00+05:30",
     "by": "partner"
    },
    {
     "status": "Delivered",
     "at": "2025-05-24T19:03:00+05:30",
     "by": "partner"
    }
   ],
   "review": {
    "rating": 5,
    "comment": "Silk saree handled with real care.",
    "at": "2025-05-24T21:10:00+05:30"
   },
   "complaint": null,
   "createdAt": "2025-05-22T11:03:00+05:30"
  },
  {
   "id": "o_003",
   "code": "RR250709-103",
   "customerId": "c_ananya",
   "customerName": "Ananya Iyer",
   "customerPhone": "97170 65401",
   "customerEmail": "ananya@demo.in",
   "address": "House 77, Sector 15 Part 2, Gurugram",
   "service": "wash_fold",
   "clothType": "Mixed fabrics",
   "qty": 5,
   "notes": "",
   "pickupDate": "2025-07-09",
   "pickupSlot": "02:00 PM - 04:00 PM",
   "deliveryDate": "2025-07-11",
   "deliverySlot": "05:00 PM - 07:00 PM",
   "paymentMode": "COD",
   "paymentStatus": "Paid",
   "base": 200,
   "gst": 36,
   "fee": 40,
   "total": 276,
   "status": "Delivered",
   "partnerId": "p_urban",
   "partnerName": "Urban Wash Co.",
   "history": [
    {
     "status": "Placed",
     "at": "2025-07-09T10:53:00+05:30",
     "by": "customer"
    },
    {
     "status": "Picked Up",
     "at": "2025-07-09T12:53:00+05:30",
     "by": "partner"
    },
    {
     "status": "Washing",
     "at": "2025-07-10T14:53:00+05:30",
     "by": "partner"
    },
    {
     "status": "Out for Delivery",
     "at": "2025-07-10T16:53:00+05:30",
     "by": "partner"
    },
    {
     "status": "Delivered",
     "at": "2025-07-11T18:53:00+05:30",
     "by": "partner"
    }
   ],
   "review": {
    "rating": 4,
    "comment": "",
    "at": "2025-07-11T21:10:00+05:30"
   },
   "complaint": null,
   "createdAt": "2025-07-09T10:53:00+05:30"
  },
  {
   "id": "o_004",
   "code": "RR250918-104",
   "customerId": "c_kabir",
   "customerName": "Kabir Singh",
   "customerPhone": "98731 90087",
   "customerEmail": "kabir@demo.in",
   "address": "Flat 504, Sector 56, Gurugram",
   "service": "wash_iron",
   "clothType": "Wool",
   "qty": 2,
   "notes": "Please use mild detergent.",
   "pickupDate": "2025-09-18",
   "pickupSlot": "10:00 AM - 12:00 PM",
   "deliveryDate": "2025-09-20",
   "deliverySlot": "02:00 PM - 04:00 PM",
   "paymentMode": "UPI",
   "paymentStatus": "Paid",
   "base": 120,
   "gst": 21.6,
   "fee": 40,
   "total": 181.6,
   "status": "Delivered",
   "partnerId": "p_fresh",
   "partnerName": "FreshFold Laundry",
   "history": [
    {
     "status": "Placed",
     "at": "2025-09-18T11:32:00+05:30",
     "by": "customer"
    },
    {
     "status": "Picked Up",
     "at": "2025-09-18T13:32:00+05:30",
     "by": "partner"
    },
    {
     "status": "Washing",
     "at": "2025-09-19T15:32:00+05:30",
     "by": "partner"
    },
    {
     "status": "Out for Delivery",
     "at": "2025-09-19T17:32:00+05:30",
     "by": "partner"
    },
    {
     "status": "Delivered",
     "at": "2025-09-20T19:32:00+05:30",
     "by": "partner"
    }
   ],
   "review": {
    "rating": 3,
    "comment": "Pickup was right on time. Will use again.",
    "at": "2025-09-20T21:10:00+05:30"
   },
   "complaint": null,
   "createdAt": "2025-09-18T11:32:00+05:30"
  },
  {
   "id": "o_005",
   "code": "RR251027-105",
   "customerId": "c_priya",
   "customerName": "Priya Sharma",
   "customerPhone": "98110 23456",
   "customerEmail": "priya@demo.in",
   "address": "B-42, Sushant Lok 1, Gurugram",
   "service": "dry_clean",
   "clothType": "Denim",
   "qty": 3,
   "notes": "",
   "pickupDate": "2025-10-27",
   "pickupSlot": "08:00 AM - 10:00 AM",
   "deliveryDate": "2025-10-29",
   "deliverySlot": "02:00 PM - 04:00 PM",
   "paymentMode": "UPI",
   "paymentStatus": "Paid",
   "base": 450,
   "gst": 81,
   "fee": 40,
   "total": 571,
   "status": "Delivered",
   "partnerId": "p_urban",
   "partnerName": "Urban Wash Co.",
   "history": [
    {
     "status": "Placed",
     "at": "2025-10-27T09:21:00+05:30",
     "by": "customer"
    },
    {
     "status": "Picked Up",
     "at": "2025-10-27T11:21:00+05:30",
     "by": "partner"
    },
    {
     "status": "Washing",
     "at": "2025-10-28T13:21:00+05:30",
     "by": "partner"
    },
    {
     "status": "Out for Delivery",
     "at": "2025-10-28T15:21:00+05:30",
     "by": "partner"
    },
    {
     "status": "Delivered",
     "at": "2025-10-29T17:21:00+05:30",
     "by": "partner"
    }
   ],
   "review": {
    "rating": 5,
    "comment": "Loved the packaging and the fresh smell!",
    "at": "2025-10-29T21:10:00+05:30"
   },
   "complaint": null,
   "createdAt": "2025-10-27T09:21:00+05:30"
  },
  {
   "id": "o_006",
   "code": "RR251212-106",
   "customerId": "c_rohan",
   "customerName": "Rohan Mehta",
   "customerPhone": "99580 44120",
   "customerEmail": "rohan@demo.in",
   "address": "Flat 1203, Tower C, DLF Park Place, Gurugram",
   "service": "wash_fold",
   "clothType": "Wool",
   "qty": 4,
   "notes": "",
   "pickupDate": "2025-12-12",
   "pickupSlot": "10:00 AM - 12:00 PM",
   "deliveryDate": "2025-12-14",
   "deliverySlot": "02:00 PM - 04:00 PM",
   "paymentMode": "UPI",
   "paymentStatus": "Paid",
   "base": 160,
   "gst": 28.8,
   "fee": 40,
   "total": 228.8,
   "status": "Delivered",
   "partnerId": "p_spark",
   "partnerName": "Spark Clean Hub",
   "history": [
    {
     "status": "Placed",
     "at": "2025-12-12T09:31:00+05:30",
     "by": "customer"
    },
    {
     "status": "Picked Up",
     "at": "2025-12-12T11:31:00+05:30",
     "by": "partner"
    },
    {
     "status": "Washing",
     "at": "2025-12-13T13:31:00+05:30",
     "by": "partner"
    },
    {
     "status": "Out for Delivery",
     "at": "2025-12-13T15:31:00+05:30",
     "by": "partner"
    },
    {
     "status": "Delivered",
     "at": "2025-12-14T17:31:00+05:30",
     "by": "partner"
    }
   ],
   "review": null,
   "complaint": null,
   "createdAt": "2025-12-12T09:31:00+05:30"
  },
  {
   "id": "o_007",
   "code": "RR260108-107",
   "customerId": "c_ananya",
   "customerName": "Ananya Iyer",
   "customerPhone": "97170 65401",
   "customerEmail": "ananya@demo.in",
   "address": "House 77, Sector 15 Part 2, Gurugram",
   "service": "express",
   "clothType": "Wool",
   "qty": 4,
   "notes": "",
   "pickupDate": "2026-01-08",
   "pickupSlot": "10:00 AM - 12:00 PM",
   "deliveryDate": "2026-01-09",
   "deliverySlot": "05:00 PM - 07:00 PM",
   "paymentMode": "COD",
   "paymentStatus": "Paid",
   "base": 400,
   "gst": 72,
   "fee": 40,
   "total": 512,
   "status": "Delivered",
   "partnerId": "p_fresh",
   "partnerName": "FreshFold Laundry",
   "history": [
    {
     "status": "Placed",
     "at": "2026-01-08T10:29:00+05:30",
     "by": "customer"
    },
    {
     "status": "Picked Up",
     "at": "2026-01-08T12:29:00+05:30",
     "by": "partner"
    },
    {
     "status": "Washing",
     "at": "2026-01-09T14:29:00+05:30",
     "by": "partner"
    },
    {
     "status": "Out for Delivery",
     "at": "2026-01-09T16:29:00+05:30",
     "by": "partner"
    },
    {
     "status": "Delivered",
     "at": "2026-01-09T18:29:00+05:30",
     "by": "partner"
    }
   ],
   "review": {
    "rating": 4,
    "comment": "Silk saree handled with real care.",
    "at": "2026-01-09T21:10:00+05:30"
   },
   "complaint": null,
   "createdAt": "2026-01-08T10:29:00+05:30"
  },
  {
   "id": "o_008",
   "code": "RR260215-108",
   "customerId": "c_kabir",
   "customerName": "Kabir Singh",
   "customerPhone": "98731 90087",
   "customerEmail": "kabir@demo.in",
   "address": "Flat 504, Sector 56, Gurugram",
   "service": "wash_iron",
   "clothType": "Cotton",
   "qty": 5,
   "notes": "",
   "pickupDate": "2026-02-15",
   "pickupSlot": "08:00 AM - 10:00 AM",
   "deliveryDate": "2026-02-17",
   "deliverySlot": "10:00 AM - 12:00 PM",
   "paymentMode": "UPI",
   "paymentStatus": "Paid",
   "base": 300,
   "gst": 54,
   "fee": 40,
   "total": 394,
   "status": "Delivered",
   "partnerId": "p_spark",
   "partnerName": "Spark Clean Hub",
   "history": [
    {
     "status": "Placed",
     "at": "2026-02-15T11:51:00+05:30",
     "by": "customer"
    },
    {
     "status": "Picked Up",
     "at": "2026-02-15T13:51:00+05:30",
     "by": "partner"
    },
    {
     "status": "Washing",
     "at": "2026-02-16T15:51:00+05:30",
     "by": "partner"
    },
    {
     "status": "Out for Delivery",
     "at": "2026-02-16T17:51:00+05:30",
     "by": "partner"
    },
    {
     "status": "Delivered",
     "at": "2026-02-17T19:51:00+05:30",
     "by": "partner"
    }
   ],
   "review": {
    "rating": 3,
    "comment": "Good wash, slight delay on delivery.",
    "at": "2026-02-17T21:10:00+05:30"
   },
   "complaint": null,
   "createdAt": "2026-02-15T11:51:00+05:30"
  },
  {
   "id": "o_009",
   "code": "RR260321-109",
   "customerId": "c_priya",
   "customerName": "Priya Sharma",
   "customerPhone": "98110 23456",
   "customerEmail": "priya@demo.in",
   "address": "B-42, Sushant Lok 1, Gurugram",
   "service": "wash_fold",
   "clothType": "Silk",
   "qty": 2,
   "notes": "",
   "pickupDate": "2026-03-21",
   "pickupSlot": "08:00 AM - 10:00 AM",
   "deliveryDate": "2026-03-23",
   "deliverySlot": "02:00 PM - 04:00 PM",
   "paymentMode": "COD",
   "paymentStatus": "Paid",
   "base": 80,
   "gst": 14.4,
   "fee": 40,
   "total": 134.4,
   "status": "Delivered",
   "partnerId": "p_urban",
   "partnerName": "Urban Wash Co.",
   "history": [
    {
     "status": "Placed",
     "at": "2026-03-21T09:26:00+05:30",
     "by": "customer"
    },
    {
     "status": "Picked Up",
     "at": "2026-03-21T11:26:00+05:30",
     "by": "partner"
    },
    {
     "status": "Washing",
     "at": "2026-03-22T13:26:00+05:30",
     "by": "partner"
    },
    {
     "status": "Out for Delivery",
     "at": "2026-03-22T15:26:00+05:30",
     "by": "partner"
    },
    {
     "status": "Delivered",
     "at": "2026-03-23T17:26:00+05:30",
     "by": "partner"
    }
   ],
   "review": null,
   "complaint": null,
   "createdAt": "2026-03-21T09:26:00+05:30"
  },
  {
   "id": "o_010",
   "code": "RR260411-110",
   "customerId": "c_rohan",
   "customerName": "Rohan Mehta",
   "customerPhone": "99580 44120",
   "customerEmail": "rohan@demo.in",
   "address": "Flat 1203, Tower C, DLF Park Place, Gurugram",
   "service": "express",
   "clothType": "Cotton",
   "qty": 7,
   "notes": "",
   "pickupDate": "2026-04-11",
   "pickupSlot": "02:00 PM - 04:00 PM",
   "deliveryDate": "2026-04-12",
   "deliverySlot": "05:00 PM - 07:00 PM",
   "paymentMode": "COD",
   "paymentStatus": "Paid",
   "base": 700,
   "gst": 126,
   "fee": 40,
   "total": 866,
   "status": "Delivered",
   "partnerId": "p_fresh",
   "partnerName": "FreshFold Laundry",
   "history": [
    {
     "status": "Placed",
     "at": "2026-04-11T11:16:00+05:30",
     "by": "customer"
    },
    {
     "status": "Picked Up",
     "at": "2026-04-11T13:16:00+05:30",
     "by": "partner"
    },
    {
     "status": "Washing",
     "at": "2026-04-12T15:16:00+05:30",
     "by": "partner"
    },
    {
     "status": "Out for Delivery",
     "at": "2026-04-12T17:16:00+05:30",
     "by": "partner"
    },
    {
     "status": "Delivered",
     "at": "2026-04-12T19:16:00+05:30",
     "by": "partner"
    }
   ],
   "review": null,
   "complaint": null,
   "createdAt": "2026-04-11T11:16:00+05:30"
  },
  {
   "id": "o_011",
   "code": "RR260519-111",
   "customerId": "c_ananya",
   "customerName": "Ananya Iyer",
   "customerPhone": "97170 65401",
   "customerEmail": "ananya@demo.in",
   "address": "House 77, Sector 15 Part 2, Gurugram",
   "service": "wash_fold",
   "clothType": "Denim",
   "qty": 2,
   "notes": "Please use mild detergent.",
   "pickupDate": "2026-05-19",
   "pickupSlot": "08:00 AM - 10:00 AM",
   "deliveryDate": "2026-05-21",
   "deliverySlot": "02:00 PM - 04:00 PM",
   "paymentMode": "Card",
   "paymentStatus": "Paid",
   "base": 80,
   "gst": 14.4,
   "fee": 40,
   "total": 134.4,
   "status": "Delivered",
   "partnerId": "p_spark",
   "partnerName": "Spark Clean Hub",
   "history": [
    {
     "status": "Placed",
     "at": "2026-05-19T10:40:00+05:30",
     "by": "customer"
    },
    {
     "status": "Picked Up",
     "at": "2026-05-19T12:40:00+05:30",
     "by": "partner"
    },
    {
     "status": "Washing",
     "at": "2026-05-20T14:40:00+05:30",
     "by": "partner"
    },
    {
     "status": "Out for Delivery",
     "at": "2026-05-20T16:40:00+05:30",
     "by": "partner"
    },
    {
     "status": "Delivered",
     "at": "2026-05-21T18:40:00+05:30",
     "by": "partner"
    }
   ],
   "review": {
    "rating": 3,
    "comment": "Good wash, slight delay on delivery.",
    "at": "2026-05-21T21:10:00+05:30"
   },
   "complaint": null,
   "createdAt": "2026-05-19T10:40:00+05:30"
  },
  {
   "id": "o_012",
   "code": "RR260624-112",
   "customerId": "c_kabir",
   "customerName": "Kabir Singh",
   "customerPhone": "98731 90087",
   "customerEmail": "kabir@demo.in",
   "address": "Flat 504, Sector 56, Gurugram",
   "service": "express",
   "clothType": "Cotton",
   "qty": 2,
   "notes": "",
   "pickupDate": "2026-06-24",
   "pickupSlot": "08:00 AM - 10:00 AM",
   "deliveryDate": "2026-06-25",
   "deliverySlot": "02:00 PM - 04:00 PM",
   "paymentMode": "UPI",
   "paymentStatus": "Refunded",
   "base": 200,
   "gst": 36,
   "fee": 40,
   "total": 276,
   "status": "Cancelled",
   "partnerId": null,
   "partnerName": null,
   "history": [
    {
     "status": "Placed",
     "at": "2026-06-24T10:54:00+05:30",
     "by": "customer"
    },
    {
     "status": "Cancelled",
     "at": "2026-06-24T11:54:00+05:30",
     "by": "customer"
    }
   ],
   "review": null,
   "complaint": null,
   "createdAt": "2026-06-24T10:54:00+05:30"
  },
  {
   "id": "o_013",
   "code": "RR260713-113",
   "customerId": "c_priya",
   "customerName": "Priya Sharma",
   "customerPhone": "98110 23456",
   "customerEmail": "priya@demo.in",
   "address": "B-42, Sushant Lok 1, Gurugram",
   "service": "express",
   "clothType": "Denim",
   "qty": 3,
   "notes": "",
   "pickupDate": "2026-07-13",
   "pickupSlot": "10:00 AM - 12:00 PM",
   "deliveryDate": "2026-07-14",
   "deliverySlot": "05:00 PM - 07:00 PM",
   "paymentMode": "COD",
   "paymentStatus": "Paid",
   "base": 300,
   "gst": 54,
   "fee": 40,
   "total": 394,
   "status": "Delivered",
   "partnerId": "p_fresh",
   "partnerName": "FreshFold Laundry",
   "history": [
    {
     "status": "Placed",
     "at": "2026-07-13T09:13:00+05:30",
     "by": "customer"
    },
    {
     "status": "Picked Up",
     "at": "2026-07-13T11:13:00+05:30",
     "by": "partner"
    },
    {
     "status": "Washing",
     "at": "2026-07-14T13:13:00+05:30",
     "by": "partner"
    },
    {
     "status": "Out for Delivery",
     "at": "2026-07-14T15:13:00+05:30",
     "by": "partner"
    },
    {
     "status": "Delivered",
     "at": "2026-07-14T17:13:00+05:30",
     "by": "partner"
    }
   ],
   "review": {
    "rating": 3,
    "comment": "Silk saree handled with real care.",
    "at": "2026-07-14T21:10:00+05:30"
   },
   "complaint": null,
   "createdAt": "2026-07-13T09:13:00+05:30"
  },
  {
   "id": "o_014",
   "code": "RR260805-114",
   "customerId": "c_rohan",
   "customerName": "Rohan Mehta",
   "customerPhone": "99580 44120",
   "customerEmail": "rohan@demo.in",
   "address": "Flat 1203, Tower C, DLF Park Place, Gurugram",
   "service": "dry_clean",
   "clothType": "Wool",
   "qty": 3,
   "notes": "",
   "pickupDate": "2026-08-05",
   "pickupSlot": "08:00 AM - 10:00 AM",
   "deliveryDate": "2026-08-07",
   "deliverySlot": "10:00 AM - 12:00 PM",
   "paymentMode": "UPI",
   "paymentStatus": "Paid",
   "base": 450,
   "gst": 81,
   "fee": 40,
   "total": 571,
   "status": "Delivered",
   "partnerId": "p_spark",
   "partnerName": "Spark Clean Hub",
   "history": [
    {
     "status": "Placed",
     "at": "2026-08-05T11:07:00+05:30",
     "by": "customer"
    },
    {
     "status": "Picked Up",
     "at": "2026-08-05T13:07:00+05:30",
     "by": "partner"
    },
    {
     "status": "Washing",
     "at": "2026-08-06T15:07:00+05:30",
     "by": "partner"
    },
    {
     "status": "Out for Delivery",
     "at": "2026-08-06T17:07:00+05:30",
     "by": "partner"
    },
    {
     "status": "Delivered",
     "at": "2026-08-07T19:07:00+05:30",
     "by": "partner"
    }
   ],
   "review": {
    "rating": 3,
    "comment": "",
    "at": "2026-08-07T21:10:00+05:30"
   },
   "complaint": null,
   "createdAt": "2026-08-05T11:07:00+05:30"
  },
  {
   "id": "o_015",
   "code": "RR260902-115",
   "customerId": "c_ananya",
   "customerName": "Ananya Iyer",
   "customerPhone": "97170 65401",
   "customerEmail": "ananya@demo.in",
   "address": "House 77, Sector 15 Part 2, Gurugram",
   "service": "express",
   "clothType": "Mixed fabrics",
   "qty": 7,
   "notes": "",
   "pickupDate": "2026-09-02",
   "pickupSlot": "02:00 PM - 04:00 PM",
   "deliveryDate": "2026-09-03",
   "deliverySlot": "05:00 PM - 07:00 PM",
   "paymentMode": "COD",
   "paymentStatus": "Paid",
   "base": 700,
   "gst": 126,
   "fee": 40,
   "total": 866,
   "status": "Delivered",
   "partnerId": "p_fresh",
   "partnerName": "FreshFold Laundry",
   "history": [
    {
     "status": "Placed",
     "at": "2026-09-02T09:42:00+05:30",
     "by": "customer"
    },
    {
     "status": "Picked Up",
     "at": "2026-09-02T11:42:00+05:30",
     "by": "partner"
    },
    {
     "status": "Washing",
     "at": "2026-09-03T13:42:00+05:30",
     "by": "partner"
    },
    {
     "status": "Out for Delivery",
     "at": "2026-09-03T15:42:00+05:30",
     "by": "partner"
    },
    {
     "status": "Delivered",
     "at": "2026-09-03T17:42:00+05:30",
     "by": "partner"
    }
   ],
   "review": {
    "rating": 3,
    "comment": "Good wash, slight delay on delivery.",
    "at": "2026-09-03T21:10:00+05:30"
   },
   "complaint": null,
   "createdAt": "2026-09-02T09:42:00+05:30"
  },
  {
   "id": "o_016",
   "code": "RR260926-116",
   "customerId": "c_kabir",
   "customerName": "Kabir Singh",
   "customerPhone": "98731 90087",
   "customerEmail": "kabir@demo.in",
   "address": "Flat 504, Sector 56, Gurugram",
   "service": "express",
   "clothType": "Silk",
   "qty": 5,
   "notes": "",
   "pickupDate": "2026-09-26",
   "pickupSlot": "10:00 AM - 12:00 PM",
   "deliveryDate": "2026-09-27",
   "deliverySlot": "05:00 PM - 07:00 PM",
   "paymentMode": "UPI",
   "paymentStatus": "Paid",
   "base": 500,
   "gst": 90,
   "fee": 40,
   "total": 630,
   "status": "Delivered",
   "partnerId": "p_spark",
   "partnerName": "Spark Clean Hub",
   "history": [
    {
     "status": "Placed",
     "at": "2026-09-26T10:42:00+05:30",
     "by": "customer"
    },
    {
     "status": "Picked Up",
     "at": "2026-09-26T12:42:00+05:30",
     "by": "partner"
    },
    {
     "status": "Washing",
     "at": "2026-09-27T14:42:00+05:30",
     "by": "partner"
    },
    {
     "status": "Out for Delivery",
     "at": "2026-09-27T16:42:00+05:30",
     "by": "partner"
    },
    {
     "status": "Delivered",
     "at": "2026-09-27T18:42:00+05:30",
     "by": "partner"
    }
   ],
   "review": null,
   "complaint": null,
   "createdAt": "2026-09-26T10:42:00+05:30"
  },
  {
   "id": "o_017",
   "code": "RR261014-117",
   "customerId": "c_priya",
   "customerName": "Priya Sharma",
   "customerPhone": "98110 23456",
   "customerEmail": "priya@demo.in",
   "address": "B-42, Sushant Lok 1, Gurugram",
   "service": "wash_iron",
   "clothType": "Wool",
   "qty": 7,
   "notes": "",
   "pickupDate": "2026-10-14",
   "pickupSlot": "10:00 AM - 12:00 PM",
   "deliveryDate": "2026-10-16",
   "deliverySlot": "05:00 PM - 07:00 PM",
   "paymentMode": "COD",
   "paymentStatus": "Paid",
   "base": 420,
   "gst": 75.6,
   "fee": 40,
   "total": 535.6,
   "status": "Delivered",
   "partnerId": "p_fresh",
   "partnerName": "FreshFold Laundry",
   "history": [
    {
     "status": "Placed",
     "at": "2026-10-14T11:11:00+05:30",
     "by": "customer"
    },
    {
     "status": "Picked Up",
     "at": "2026-10-14T13:11:00+05:30",
     "by": "partner"
    },
    {
     "status": "Washing",
     "at": "2026-10-15T15:11:00+05:30",
     "by": "partner"
    },
    {
     "status": "Out for Delivery",
     "at": "2026-10-15T17:11:00+05:30",
     "by": "partner"
    },
    {
     "status": "Delivered",
     "at": "2026-10-16T19:11:00+05:30",
     "by": "partner"
    }
   ],
   "review": null,
   "complaint": {
    "text": "Pickup was about 40 minutes late.",
    "at": "2026-10-14T15:00:00+05:30",
    "status": "Resolved",
    "reply": "Sorry about that — we have added a buffer to FreshFold's route for your area."
   },
   "createdAt": "2026-10-14T11:11:00+05:30"
  },
  {
   "id": "o_018",
   "code": "RR261030-118",
   "customerId": "c_rohan",
   "customerName": "Rohan Mehta",
   "customerPhone": "99580 44120",
   "customerEmail": "rohan@demo.in",
   "address": "Flat 1203, Tower C, DLF Park Place, Gurugram",
   "service": "wash_iron",
   "clothType": "Cotton",
   "qty": 5,
   "notes": "Please use mild detergent.",
   "pickupDate": "2026-10-30",
   "pickupSlot": "02:00 PM - 04:00 PM",
   "deliveryDate": "2026-11-01",
   "deliverySlot": "05:00 PM - 07:00 PM",
   "paymentMode": "COD",
   "paymentStatus": "Paid",
   "base": 300,
   "gst": 54,
   "fee": 40,
   "total": 394,
   "status": "Delivered",
   "partnerId": "p_spark",
   "partnerName": "Spark Clean Hub",
   "history": [
    {
     "status": "Placed",
     "at": "2026-10-30T09:26:00+05:30",
     "by": "customer"
    },
    {
     "status": "Picked Up",
     "at": "2026-10-30T11:26:00+05:30",
     "by": "partner"
    },
    {
     "status": "Washing",
     "at": "2026-10-31T13:26:00+05:30",
     "by": "partner"
    },
    {
     "status": "Out for Delivery",
     "at": "2026-10-31T15:26:00+05:30",
     "by": "partner"
    },
    {
     "status": "Delivered",
     "at": "2026-11-01T17:26:00+05:30",
     "by": "partner"
    }
   ],
   "review": {
    "rating": 4,
    "comment": "Loved the packaging and the fresh smell!",
    "at": "2026-11-01T21:10:00+05:30"
   },
   "complaint": null,
   "createdAt": "2026-10-30T09:26:00+05:30"
  },
  {
   "id": "o_019",
   "code": "RR261109-119",
   "customerId": "c_ananya",
   "customerName": "Ananya Iyer",
   "customerPhone": "97170 65401",
   "customerEmail": "ananya@demo.in",
   "address": "House 77, Sector 15 Part 2, Gurugram",
   "service": "dry_clean",
   "clothType": "Denim",
   "qty": 4,
   "notes": "",
   "pickupDate": "2026-11-09",
   "pickupSlot": "02:00 PM - 04:00 PM",
   "deliveryDate": "2026-11-11",
   "deliverySlot": "05:00 PM - 07:00 PM",
   "paymentMode": "UPI",
   "paymentStatus": "Paid",
   "base": 600,
   "gst": 108,
   "fee": 40,
   "total": 748,
   "status": "Delivered",
   "partnerId": "p_fresh",
   "partnerName": "FreshFold Laundry",
   "history": [
    {
     "status": "Placed",
     "at": "2026-11-09T09:31:00+05:30",
     "by": "customer"
    },
    {
     "status": "Picked Up",
     "at": "2026-11-09T11:31:00+05:30",
     "by": "partner"
    },
    {
     "status": "Washing",
     "at": "2026-11-10T13:31:00+05:30",
     "by": "partner"
    },
    {
     "status": "Out for Delivery",
     "at": "2026-11-10T15:31:00+05:30",
     "by": "partner"
    },
    {
     "status": "Delivered",
     "at": "2026-11-11T17:31:00+05:30",
     "by": "partner"
    }
   ],
   "review": {
    "rating": 3,
    "comment": "Pickup was right on time. Will use again.",
    "at": "2026-11-11T21:10:00+05:30"
   },
   "complaint": null,
   "createdAt": "2026-11-09T09:31:00+05:30"
  },
  {
   "id": "o_020",
   "code": "RR261118-120",
   "customerId": "c_kabir",
   "customerName": "Kabir Singh",
   "customerPhone": "98731 90087",
   "customerEmail": "kabir@demo.in",
   "address": "Flat 504, Sector 56, Gurugram",
   "service": "dry_clean",
   "clothType": "Wool",
   "qty": 2,
   "notes": "",
   "pickupDate": "2026-11-18",
   "pickupSlot": "02:00 PM - 04:00 PM",
   "deliveryDate": "2026-11-20",
   "deliverySlot": "05:00 PM - 07:00 PM",
   "paymentMode": "UPI",
   "paymentStatus": "Refunded",
   "base": 300,
   "gst": 54,
   "fee": 40,
   "total": 394,
   "status": "Cancelled",
   "partnerId": null,
   "partnerName": null,
   "history": [
    {
     "status": "Placed",
     "at": "2026-11-18T11:53:00+05:30",
     "by": "customer"
    },
    {
     "status": "Cancelled",
     "at": "2026-11-18T12:53:00+05:30",
     "by": "customer"
    }
   ],
   "review": null,
   "complaint": null,
   "createdAt": "2026-11-18T11:53:00+05:30"
  },
  {
   "id": "o_021",
   "code": "RR261122-121",
   "customerId": "c_priya",
   "customerName": "Priya Sharma",
   "customerPhone": "98110 23456",
   "customerEmail": "priya@demo.in",
   "address": "B-42, Sushant Lok 1, Gurugram",
   "service": "express",
   "clothType": "Cotton",
   "qty": 2,
   "notes": "",
   "pickupDate": "2026-11-22",
   "pickupSlot": "10:00 AM - 12:00 PM",
   "deliveryDate": "2026-11-23",
   "deliverySlot": "05:00 PM - 07:00 PM",
   "paymentMode": "COD",
   "paymentStatus": "Paid",
   "base": 200,
   "gst": 36,
   "fee": 40,
   "total": 276,
   "status": "Delivered",
   "partnerId": "p_spark",
   "partnerName": "Spark Clean Hub",
   "history": [
    {
     "status": "Placed",
     "at": "2026-11-22T11:02:00+05:30",
     "by": "customer"
    },
    {
     "status": "Picked Up",
     "at": "2026-11-22T13:02:00+05:30",
     "by": "partner"
    },
    {
     "status": "Washing",
     "at": "2026-11-23T15:02:00+05:30",
     "by": "partner"
    },
    {
     "status": "Out for Delivery",
     "at": "2026-11-23T17:02:00+05:30",
     "by": "partner"
    },
    {
     "status": "Delivered",
     "at": "2026-11-23T19:02:00+05:30",
     "by": "partner"
    }
   ],
   "review": null,
   "complaint": null,
   "createdAt": "2026-11-22T11:02:00+05:30"
  },
  {
   "id": "o_022",
   "code": "RR261125-122",
   "customerId": "c_rohan",
   "customerName": "Rohan Mehta",
   "customerPhone": "99580 44120",
   "customerEmail": "rohan@demo.in",
   "address": "Flat 1203, Tower C, DLF Park Place, Gurugram",
   "service": "wash_fold",
   "clothType": "Denim",
   "qty": 2,
   "notes": "",
   "pickupDate": "2026-11-25",
   "pickupSlot": "10:00 AM - 12:00 PM",
   "deliveryDate": "2026-11-27",
   "deliverySlot": "05:00 PM - 07:00 PM",
   "paymentMode": "UPI",
   "paymentStatus": "Paid",
   "base": 80,
   "gst": 14.4,
   "fee": 40,
   "total": 134.4,
   "status": "Delivered",
   "partnerId": "p_fresh",
   "partnerName": "FreshFold Laundry",
   "history": [
    {
     "status": "Placed",
     "at": "2026-11-25T09:07:00+05:30",
     "by": "customer"
    },
    {
     "status": "Picked Up",
     "at": "2026-11-25T11:07:00+05:30",
     "by": "partner"
    },
    {
     "status": "Washing",
     "at": "2026-11-26T13:07:00+05:30",
     "by": "partner"
    },
    {
     "status": "Out for Delivery",
     "at": "2026-11-26T15:07:00+05:30",
     "by": "partner"
    },
    {
     "status": "Delivered",
     "at": "2026-11-27T17:07:00+05:30",
     "by": "partner"
    }
   ],
   "review": {
    "rating": 3,
    "comment": "Good wash, slight delay on delivery.",
    "at": "2026-11-27T21:10:00+05:30"
   },
   "complaint": null,
   "createdAt": "2026-11-25T09:07:00+05:30"
  },
  {
   "id": "o_023",
   "code": "RR261127-123",
   "customerId": "c_ananya",
   "customerName": "Ananya Iyer",
   "customerPhone": "97170 65401",
   "customerEmail": "ananya@demo.in",
   "address": "House 77, Sector 15 Part 2, Gurugram",
   "service": "express",
   "clothType": "Denim",
   "qty": 4,
   "notes": "",
   "pickupDate": "2026-11-27",
   "pickupSlot": "02:00 PM - 04:00 PM",
   "deliveryDate": "2026-11-28",
   "deliverySlot": "05:00 PM - 07:00 PM",
   "paymentMode": "Card",
   "paymentStatus": "Paid",
   "base": 400,
   "gst": 72,
   "fee": 40,
   "total": 512,
   "status": "Delivered",
   "partnerId": "p_spark",
   "partnerName": "Spark Clean Hub",
   "history": [
    {
     "status": "Placed",
     "at": "2026-11-27T10:03:00+05:30",
     "by": "customer"
    },
    {
     "status": "Picked Up",
     "at": "2026-11-27T12:03:00+05:30",
     "by": "partner"
    },
    {
     "status": "Washing",
     "at": "2026-11-28T14:03:00+05:30",
     "by": "partner"
    },
    {
     "status": "Out for Delivery",
     "at": "2026-11-28T16:03:00+05:30",
     "by": "partner"
    },
    {
     "status": "Delivered",
     "at": "2026-11-28T18:03:00+05:30",
     "by": "partner"
    }
   ],
   "review": {
    "rating": 5,
    "comment": "Clothes came back crisp and folded neatly.",
    "at": "2026-11-28T21:10:00+05:30"
   },
   "complaint": null,
   "createdAt": "2026-11-27T10:03:00+05:30"
  },
  {
   "id": "o_024",
   "code": "RR261129-124",
   "customerId": "c_kabir",
   "customerName": "Kabir Singh",
   "customerPhone": "98731 90087",
   "customerEmail": "kabir@demo.in",
   "address": "Flat 504, Sector 56, Gurugram",
   "service": "express",
   "clothType": "Denim",
   "qty": 5,
   "notes": "",
   "pickupDate": "2026-11-29",
   "pickupSlot": "08:00 AM - 10:00 AM",
   "deliveryDate": "2026-11-30",
   "deliverySlot": "02:00 PM - 04:00 PM",
   "paymentMode": "UPI",
   "paymentStatus": "Paid",
   "base": 500,
   "gst": 90,
   "fee": 40,
   "total": 630,
   "status": "Delivered",
   "partnerId": "p_fresh",
   "partnerName": "FreshFold Laundry",
   "history": [
    {
     "status": "Placed",
     "at": "2026-11-29T09:04:00+05:30",
     "by": "customer"
    },
    {
     "status": "Picked Up",
     "at": "2026-11-29T11:04:00+05:30",
     "by": "partner"
    },
    {
     "status": "Washing",
     "at": "2026-11-30T13:04:00+05:30",
     "by": "partner"
    },
    {
     "status": "Out for Delivery",
     "at": "2026-11-30T15:04:00+05:30",
     "by": "partner"
    },
    {
     "status": "Delivered",
     "at": "2026-11-30T17:04:00+05:30",
     "by": "partner"
    }
   ],
   "review": null,
   "complaint": {
    "text": "One shirt came back with a stain still on the collar.",
    "at": "2026-12-01T19:05:00+05:30",
    "status": "Open",
    "reply": ""
   },
   "createdAt": "2026-11-29T09:04:00+05:30"
  },
  {
   "id": "o_025",
   "code": "RR261201-125",
   "customerId": "c_priya",
   "customerName": "Priya Sharma",
   "customerPhone": "98110 23456",
   "customerEmail": "priya@demo.in",
   "address": "B-42, Sushant Lok 1, Gurugram",
   "service": "express",
   "clothType": "Cotton",
   "qty": 2,
   "notes": "Please use mild detergent.",
   "pickupDate": "2026-12-01",
   "pickupSlot": "08:00 AM - 10:00 AM",
   "deliveryDate": "2026-12-02",
   "deliverySlot": "10:00 AM - 12:00 PM",
   "paymentMode": "UPI",
   "paymentStatus": "Paid",
   "base": 200,
   "gst": 36,
   "fee": 40,
   "total": 276,
   "status": "Delivered",
   "partnerId": "p_spark",
   "partnerName": "Spark Clean Hub",
   "history": [
    {
     "status": "Placed",
     "at": "2026-12-01T09:24:00+05:30",
     "by": "customer"
    },
    {
     "status": "Picked Up",
     "at": "2026-12-01T11:24:00+05:30",
     "by": "partner"
    },
    {
     "status": "Washing",
     "at": "2026-12-02T13:24:00+05:30",
     "by": "partner"
    },
    {
     "status": "Out for Delivery",
     "at": "2026-12-02T15:24:00+05:30",
     "by": "partner"
    },
    {
     "status": "Delivered",
     "at": "2026-12-02T17:24:00+05:30",
     "by": "partner"
    }
   ],
   "review": null,
   "complaint": null,
   "createdAt": "2026-12-01T09:24:00+05:30"
  },
  {
   "id": "o_026",
   "code": "RR261202-126",
   "customerId": "c_rohan",
   "customerName": "Rohan Mehta",
   "customerPhone": "99580 44120",
   "customerEmail": "rohan@demo.in",
   "address": "Flat 1203, Tower C, DLF Park Place, Gurugram",
   "service": "express",
   "clothType": "Wool",
   "qty": 6,
   "notes": "",
   "pickupDate": "2026-12-02",
   "pickupSlot": "10:00 AM - 12:00 PM",
   "deliveryDate": "2026-12-03",
   "deliverySlot": "05:00 PM - 07:00 PM",
   "paymentMode": "COD",
   "paymentStatus": "Pending",
   "base": 600,
   "gst": 108,
   "fee": 40,
   "total": 748,
   "status": "Out for Delivery",
   "partnerId": "p_fresh",
   "partnerName": "FreshFold Laundry",
   "history": [
    {
     "status": "Placed",
     "at": "2026-12-02T11:47:00+05:30",
     "by": "customer"
    },
    {
     "status": "Picked Up",
     "at": "2026-12-02T13:47:00+05:30",
     "by": "partner"
    },
    {
     "status": "Washing",
     "at": "2026-12-03T15:47:00+05:30",
     "by": "partner"
    },
    {
     "status": "Out for Delivery",
     "at": "2026-12-03T17:47:00+05:30",
     "by": "partner"
    }
   ],
   "review": null,
   "complaint": null,
   "createdAt": "2026-12-02T11:47:00+05:30"
  },
  {
   "id": "o_027",
   "code": "RR261203-127",
   "customerId": "c_ananya",
   "customerName": "Ananya Iyer",
   "customerPhone": "97170 65401",
   "customerEmail": "ananya@demo.in",
   "address": "House 77, Sector 15 Part 2, Gurugram",
   "service": "dry_clean",
   "clothType": "Wool",
   "qty": 2,
   "notes": "",
   "pickupDate": "2026-12-03",
   "pickupSlot": "10:00 AM - 12:00 PM",
   "deliveryDate": "2026-12-05",
   "deliverySlot": "02:00 PM - 04:00 PM",
   "paymentMode": "UPI",
   "paymentStatus": "Paid",
   "base": 300,
   "gst": 54,
   "fee": 40,
   "total": 394,
   "status": "Washing",
   "partnerId": "p_spark",
   "partnerName": "Spark Clean Hub",
   "history": [
    {
     "status": "Placed",
     "at": "2026-12-03T10:42:00+05:30",
     "by": "customer"
    },
    {
     "status": "Picked Up",
     "at": "2026-12-03T12:42:00+05:30",
     "by": "partner"
    },
    {
     "status": "Washing",
     "at": "2026-12-04T14:42:00+05:30",
     "by": "partner"
    }
   ],
   "review": null,
   "complaint": null,
   "createdAt": "2026-12-03T10:42:00+05:30"
  },
  {
   "id": "o_028",
   "code": "RR261203-128",
   "customerId": "c_kabir",
   "customerName": "Kabir Singh",
   "customerPhone": "98731 90087",
   "customerEmail": "kabir@demo.in",
   "address": "Flat 504, Sector 56, Gurugram",
   "service": "dry_clean",
   "clothType": "Mixed fabrics",
   "qty": 3,
   "notes": "",
   "pickupDate": "2026-12-03",
   "pickupSlot": "02:00 PM - 04:00 PM",
   "deliveryDate": "2026-12-05",
   "deliverySlot": "05:00 PM - 07:00 PM",
   "paymentMode": "COD",
   "paymentStatus": "Pending",
   "base": 450,
   "gst": 81,
   "fee": 40,
   "total": 571,
   "status": "Picked Up",
   "partnerId": "p_fresh",
   "partnerName": "FreshFold Laundry",
   "history": [
    {
     "status": "Placed",
     "at": "2026-12-03T10:28:00+05:30",
     "by": "customer"
    },
    {
     "status": "Picked Up",
     "at": "2026-12-03T12:28:00+05:30",
     "by": "partner"
    }
   ],
   "review": null,
   "complaint": null,
   "createdAt": "2026-12-03T10:28:00+05:30"
  },
  {
   "id": "o_029",
   "code": "RR261204-129",
   "customerId": "c_priya",
   "customerName": "Priya Sharma",
   "customerPhone": "98110 23456",
   "customerEmail": "priya@demo.in",
   "address": "B-42, Sushant Lok 1, Gurugram",
   "service": "express",
   "clothType": "Mixed fabrics",
   "qty": 4,
   "notes": "",
   "pickupDate": "2026-12-04",
   "pickupSlot": "10:00 AM - 12:00 PM",
   "deliveryDate": "2026-12-05",
   "deliverySlot": "05:00 PM - 07:00 PM",
   "paymentMode": "UPI",
   "paymentStatus": "Paid",
   "base": 400,
   "gst": 72,
   "fee": 40,
   "total": 512,
   "status": "Placed",
   "partnerId": "p_spark",
   "partnerName": "Spark Clean Hub",
   "history": [
    {
     "status": "Placed",
     "at": "2026-12-04T11:43:00+05:30",
     "by": "customer"
    }
   ],
   "review": null,
   "complaint": null,
   "createdAt": "2026-12-04T11:43:00+05:30"
  },
  {
   "id": "o_030",
   "code": "RR261204-130",
   "customerId": "c_rohan",
   "customerName": "Rohan Mehta",
   "customerPhone": "99580 44120",
   "customerEmail": "rohan@demo.in",
   "address": "Flat 1203, Tower C, DLF Park Place, Gurugram",
   "service": "express",
   "clothType": "Wool",
   "qty": 3,
   "notes": "",
   "pickupDate": "2026-12-04",
   "pickupSlot": "02:00 PM - 04:00 PM",
   "deliveryDate": "2026-12-05",
   "deliverySlot": "05:00 PM - 07:00 PM",
   "paymentMode": "UPI",
   "paymentStatus": "Paid",
   "base": 300,
   "gst": 54,
   "fee": 40,
   "total": 394,
   "status": "Placed",
   "partnerId": null,
   "partnerName": null,
   "history": [
    {
     "status": "Placed",
     "at": "2026-12-04T11:47:00+05:30",
     "by": "customer"
    }
   ],
   "review": null,
   "complaint": null,
   "createdAt": "2026-12-04T11:47:00+05:30"
  },
  {
   "id": "o_031",
   "code": "RR261204-131",
   "customerId": "c_ananya",
   "customerName": "Ananya Iyer",
   "customerPhone": "97170 65401",
   "customerEmail": "ananya@demo.in",
   "address": "House 77, Sector 15 Part 2, Gurugram",
   "service": "dry_clean",
   "clothType": "Wool",
   "qty": 3,
   "notes": "",
   "pickupDate": "2026-12-04",
   "pickupSlot": "02:00 PM - 04:00 PM",
   "deliveryDate": "2026-12-06",
   "deliverySlot": "05:00 PM - 07:00 PM",
   "paymentMode": "UPI",
   "paymentStatus": "Paid",
   "base": 450,
   "gst": 81,
   "fee": 40,
   "total": 571,
   "status": "Placed",
   "partnerId": null,
   "partnerName": null,
   "history": [
    {
     "status": "Placed",
     "at": "2026-12-04T11:15:00+05:30",
     "by": "customer"
    }
   ],
   "review": null,
   "complaint": null,
   "createdAt": "2026-12-04T11:15:00+05:30"
  }
 ],
 "notifications": [
  {
   "id": "n_001",
   "title": "Diwali offer is live",
   "message": "Flat ₹50 off on Dry Cleaning orders above ₹600 this week.",
   "audience": "customers",
   "createdAt": "2026-11-02T10:00:00+05:30",
   "by": "Riya Kapoor"
  },
  {
   "id": "n_002",
   "title": "New packaging from Monday",
   "message": "Partners, please use the new recyclable garment bags for all deliveries.",
   "audience": "partners",
   "createdAt": "2026-11-28T09:30:00+05:30",
   "by": "Riya Kapoor"
  }
 ]
};
