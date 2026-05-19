/**
 * Database Seed Script
 * Creates sample admin/user accounts and realistic complaint data
 * Run: npm run seed
 */
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Complaint = require('../models/Complaint');
const connectDB = require('./db');

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany({});
    await Complaint.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create users
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'admin123',
      role: 'admin',
    });

    const user = await User.create({
      name: 'Rahul Sharma',
      email: 'rahul@example.com',
      password: 'user123',
      role: 'user',
    });

    console.log('👤 Users created');

    // Create sample complaints
    const complaints = [
      {
        name: 'Rahul Sharma',
        email: 'rahul@example.com',
        title: 'Water Pipeline Burst Near Market',
        description: 'A major water pipeline has burst near the main market area causing severe water logging and disruption to traffic. Water is flowing continuously and has been going on for 3 hours.',
        category: 'Water Supply',
        location: 'Sector 15, Ghaziabad',
        status: 'In Progress',
        priority: 'Critical',
        department: 'Water & Sewage Department',
        aiSummary: 'Major pipeline burst causing water logging near market area in Sector 15.',
        autoResponse: 'Your complaint has been registered. Emergency team has been dispatched to Sector 15.',
        urgencyScore: 9,
        user: user._id,
      },
      {
        name: 'Priya Patel',
        email: 'priya@example.com',
        title: 'Streetlight Not Working',
        description: 'The streetlights on the main road near the park have not been working for the past week. It is very dark and unsafe for pedestrians at night.',
        category: 'Electricity',
        location: 'MG Road, Noida',
        status: 'Pending',
        priority: 'High',
        department: 'Power & Energy Department',
        aiSummary: 'Non-functional streetlights on MG Road creating safety hazard.',
        autoResponse: 'Your complaint about streetlights has been forwarded to the Power Department.',
        urgencyScore: 7,
        user: user._id,
      },
      {
        name: 'Amit Kumar',
        email: 'amit@example.com',
        title: 'Garbage Not Collected for 5 Days',
        description: 'The garbage collection vehicle has not visited our colony for the past 5 days. Waste is piling up and creating health hazards. Stray animals are also scattering the garbage.',
        category: 'Garbage',
        location: 'Vasant Kunj, Delhi',
        status: 'Pending',
        priority: 'High',
        department: 'Sanitation & Waste Management',
        aiSummary: 'Garbage not collected for 5 days in Vasant Kunj creating health hazards.',
        autoResponse: 'We apologize for the inconvenience. Sanitation team will visit your area within 24 hours.',
        urgencyScore: 7,
        user: user._id,
      },
      {
        name: 'Sneha Reddy',
        email: 'sneha@example.com',
        title: 'Pothole on Main Highway',
        description: 'There is a large pothole on the national highway near the toll plaza. Multiple vehicles have been damaged and it poses a serious accident risk.',
        category: 'Roads',
        location: 'NH-48, Gurugram',
        status: 'In Progress',
        priority: 'Critical',
        department: 'Public Works Department',
        aiSummary: 'Dangerous pothole on NH-48 near toll plaza causing vehicle damage.',
        autoResponse: 'Your complaint has been registered. Road repair team has been notified for immediate action.',
        urgencyScore: 9,
        user: user._id,
      },
      {
        name: 'Vikram Singh',
        email: 'vikram@example.com',
        title: 'Internet Outage in Colony',
        description: 'The entire colony has been without internet for 2 days. Multiple ISPs are affected. Work from home is severely impacted for many residents.',
        category: 'Internet',
        location: 'Dwarka Sector 7, Delhi',
        status: 'Resolved',
        priority: 'Medium',
        department: 'Telecommunications Department',
        aiSummary: 'Internet outage affecting entire colony in Dwarka Sector 7 for 2 days.',
        autoResponse: 'The issue has been escalated to the Telecommunications Department. Service restoration expected within 24 hours.',
        urgencyScore: 6,
        user: user._id,
      },
      {
        name: 'Anita Desai',
        email: 'anita@example.com',
        title: 'Broken Traffic Signal',
        description: 'The traffic signal at the main crossing has been malfunctioning since yesterday. It shows green in all directions causing near-miss accidents.',
        category: 'Public Safety',
        location: 'Connaught Place, Delhi',
        status: 'Pending',
        priority: 'Critical',
        department: 'Law Enforcement & Safety Department',
        aiSummary: 'Malfunctioning traffic signal showing green in all directions at CP crossing.',
        autoResponse: 'This is a critical safety issue. Traffic police have been alerted immediately.',
        urgencyScore: 10,
        user: user._id,
      },
      {
        name: 'Rajesh Gupta',
        email: 'rajesh@example.com',
        title: 'Low Water Pressure',
        description: 'We have been experiencing very low water pressure in our area for the past week. The water barely trickles out of taps during morning hours.',
        category: 'Water Supply',
        location: 'Laxmi Nagar, Delhi',
        status: 'Pending',
        priority: 'Medium',
        department: 'Water & Sewage Department',
        aiSummary: 'Low water pressure affecting Laxmi Nagar area, especially during morning hours.',
        autoResponse: 'Your complaint has been noted. Water department engineers will inspect the supply line.',
        urgencyScore: 5,
        user: user._id,
      },
      {
        name: 'Meena Kumari',
        email: 'meena@example.com',
        title: 'Frequent Power Cuts',
        description: 'Our area faces 4-5 power cuts daily, each lasting 1-2 hours. This has been going on for the past 10 days. Voltage fluctuations have damaged several appliances.',
        category: 'Electricity',
        location: 'Indirapuram, Ghaziabad',
        status: 'In Progress',
        priority: 'High',
        department: 'Power & Energy Department',
        aiSummary: 'Frequent power cuts (4-5 daily) with voltage fluctuations in Indirapuram.',
        autoResponse: 'Your complaint about power disruptions has been escalated. A repair team is investigating the transformer issue.',
        urgencyScore: 7,
        user: user._id,
      },
      {
        name: 'Suresh Yadav',
        email: 'suresh@example.com',
        title: 'Open Manhole on Footpath',
        description: 'There is an open manhole on the footpath near the school. The cover is missing and it is very dangerous for children walking to school.',
        category: 'Public Safety',
        location: 'Mayur Vihar Phase 2, Delhi',
        status: 'Resolved',
        priority: 'Critical',
        department: 'Public Works Department',
        aiSummary: 'Open manhole near school footpath posing danger to children.',
        autoResponse: 'Emergency team has been dispatched. Temporary barriers will be placed immediately.',
        urgencyScore: 10,
        user: user._id,
      },
      {
        name: 'Kavita Joshi',
        email: 'kavita@example.com',
        title: 'Overflowing Drainage',
        description: 'The drainage near our house has been overflowing for 3 days. Dirty water is entering homes and the smell is unbearable. Risk of diseases spreading.',
        category: 'Water Supply',
        location: 'Rohini Sector 3, Delhi',
        status: 'Rejected',
        priority: 'High',
        department: 'Water & Sewage Department',
        aiSummary: 'Overflowing drainage causing dirty water to enter homes in Rohini Sector 3.',
        autoResponse: 'Your complaint has been forwarded to the sewage department. Inspection team will visit within 48 hours.',
        urgencyScore: 8,
        user: user._id,
      },
    ];

    await Complaint.insertMany(complaints);
    console.log(`📋 ${complaints.length} sample complaints created`);

    console.log('\n✅ Seed completed successfully!');
    console.log('📧 Admin: admin@example.com / admin123');
    console.log('📧 User:  rahul@example.com / user123\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed failed:', error.message);
    process.exit(1);
  }
};

seedData();
