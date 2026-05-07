import {
	FaClock,
	FaCog,
	FaEnvelope,
	FaFacebook,
	FaInstagram,
	FaMapMarkerAlt,
	FaPaintBrush,
	FaPhoneAlt,
	FaTiktok,
	FaTools,
	FaTwitter,
	FaYoutube,
} from "react-icons/fa";
import {
	FiHeart as Heart,
	FiAward as Award,
	FiUsers as Users,
	FiTrendingUp as TrendingUp,
} from "react-icons/fi";

export const categories = [
	{ id: "all", name: "All" },
	{ id: "tricycles", name: "Tricycles" },
	{ id: "motorcycles", name: "Motorcycles" },
	{ id: "tuktuks", name: "Tuk-Tuks" },
	{ id: "parts", name: "Spare Parts" },
];

export const galleryItems = [
	{
		id: 1,
		title: "Classic Red Tuk-Tuk",
		category: "tuktuks",
		image: "/assets/bike_out.jpg",
		description: "Our flagship model with enhanced comfort and style.",
	},
	{
		id: 2,
		title: "Tipping Tricycle",
		category: "tricycles",
		image: "/assets/tipping.jpg",
		description: "Perfect for tipping making offloading easier.",
	},
	{
		id: 3,
		title: "Water bouser Tricycle",
		category: "tricycles",
		image: "/assets/IMG-20250425-WA0086.jpg",
		description: "Maximum storage capacity for all your delivery needs.",
	},
	{
		id: 4,
		title: "Cargo Tricycle",
		category: "motorcycles",
		image: "/assets/green_1.jpg",
		description: "Eco-friendly option with powerful performance.",
	},
	{
		id: 5,
		title: "Premium Tuk-Tuk",
		category: "tuktuks",
		image: "/assets/four_wheel.jpg",
		description: "Luxury experience with premium materials.",
	},
	{
		id: 6,
		title: "Engine Parts Kit",
		category: "parts",
		image: "/assets/green_engine_showcase.jpg",
		description: "Complete kit for engine maintenance and repair.",
	},
	{
		id: 7,
		title: "Custom Wheels",
		category: "parts",
		image: "/assets/tires.jpg",
		description: "Durable and stylish wheel options for all models.",
	},
	{
		id: 8,
		title: "Shock Absorbers",
		category: "parts",
		image: "/assets/shocks.jpg",
		description: "Built for long distances with maximum comfort.",
	},
];

export const leadTeam = [
	{
		name: "John Smith",
		role: "CEO & Founder",
		image: "/api/placeholder/400/400",
		bio: "With over 20 years in the industry, John brings unparalleled expertise in vehicle manufacturing.",
	},
	{
		name: "Sarah Johnson",
		role: "Head of Design",
		image: "/api/placeholder/400/400",
		bio: "Sarah leads our innovative design team, creating vehicles that combine style with functionality.",
	},
	{
		name: "Michael Chen",
		role: "Technical Director",
		image: "/api/placeholder/400/400",
		bio: "Michael ensures all our vehicles meet the highest technical standards and performance metrics.",
	},
];

export const featuredVehicles = [
	{
		id: 1,
		name: "Water Cooled (175CC)",
		description:
			"Our modern air-cooled (175CC) Tuk-tuk features an 18-liter fuel tank, offering an extended driving range between refuels. It is equipped with a stability bar to enhance safety by preventing shifting or sliding during operation, and it boasts a high-capacity carriage for efficient transport.",
		image: "/assets/175cc.jpg",

		highlights: [
			"Economical 200cc engine",
			"Fuel efficiency up to 15km/l",
			"Ideal for urban and rural transport",
		],
		specs: {
			engine_capacity: "175cc",
			fuel_type: "Petrol",
			transmission: "Manual",
			weight: "500kg",
			carriage_capacity: "800kgs",
			top_speed: "60 km/h",
			warranty_period: "6 months",
		},
		availability: "IN Stock",
		warranty: "6 Months Manufacturer Warranty",
		financingOptions: "Flexible payment plans available",
	},
	{
		id: 2,
		name: "Air Cooled (200CC)",
		description:
			"Our modern air-cooled (200CC) Tuk-tuk features an 18-liter fuel tank, offering an extended driving range between refuels. It is equipped with a stability bar to enhance safety by preventing shifting or sliding during operation, and it boasts a high-capacity carriage for efficient transport.",
		image: "/assets/200cc.jpg",

		highlights: [
			"Economical 200cc engine",
			"Fuel efficiency up to 15km/l",
			"Ideal for urban and rural transport",
		],
		specs: {
			engine_capacity: "200cc",
			fuel_type: "Petrol",
			transmission: "Manual",
			weight: "500kg",
			carriage_capacity: "1 Tonne",
			top_speed: "60 km/h",
			warranty_period: "6 months",
		},
		availability: "In Stock",
		warranty: "6 Months Manufacturer Warranty",
		financingOptions: "Flexible payment plans available",
	},
	{
		id: 3,
		name: "Water Cooled(250CC)",
		description:
			"Our modern water-cooled Tuk-tuk is designed for performance and reliability, featuring an 18-liter fuel tank that provides an extended driving range between refuels. For enhanced safety, it includes a stability bar that minimizes shifting or sliding during operation, along with a high-capacity carriage for efficient cargo transport. A secondary air filter is integrated to boost engine efficiency and reduce emissions. Additional features include an extra seat, toolbox, Bluetooth connectivity, speedometer, fuel sensor, metallic windscreen, and reverse gear making it a versatile and dependable choice for both commercial and personal use.",
		image: "/assets/250cc.jpg",

		highlights: [
			"Economical 250cc engine",
			"Fuel efficiency up to 38km/l",
			"Manual Breaking System",
			"Comfort seating for 3 passengers",
			"Stereo Bluetooth system",
			"Ideal for urban and rural transport",
		],
		specs: {
			engine_capacity: "250cc",
			fuel_type: "Petrol",
			transmission: "Manual",
			seating_capacity: "3 + Driver",
			weight: "350kg",
			top_speed: "65 km/h",
			fuel_tank_capacity: "18L",
			warranty_period: "6 months",
			carriage_capacity: "1.5 Tonne",
		},
		availability: "In Stock",
		warranty: "6 month Manufacturer Warranty",
		financingOptions: "Flexible payment plans available",
	},
	{
		id: 4,
		name: "Water Cooled(300CC) Non-Tipping",
		description:
			"Our modern water-cooled Tuk-tuk is designed for performance and reliability, featuring an 18-liter fuel tank that provides an extended driving range between refuels. For enhanced safety, it includes a stability bar that minimizes shifting or sliding during operation, along with a high-capacity carriage for efficient cargo transport. A secondary air filter is integrated to boost engine efficiency and reduce emissions. Additional features include an extra seat, toolbox, Bluetooth connectivity, speedometer, fuel sensor, metallic windscreen,reverse gear and LED Headlight making it a versatile and dependable choice for both commercial and personal use.",
		image: "/image2.jpg",

		highlights: [
			"Economical 300cc engine",
			"Fuel efficiency up to 38km/l",
			"Comfort seating for 3 passengers",
			"Stereo radio system",
			"Ideal for urban and rural transport",
		],
		specs: {
			engine_capacity: "300cc",
			fuel_type: "Petrol",
			transmission: "Manual",
			seating_capacity: "3 + Driver",
			weight: "350kg",
			top_speed: "65 km/h",
			carriage_capacity: "2 Tonnes",
			fuel_tank_capacity: "18L",
			warranty_period: "6 months",
		},
		availability: "In Stock",
		warranty: "6 month Manufacturer Warranty",
		financingOptions: "Flexible payment plans available",
	},
	{
		id: 5,
		name: "Water Cooled(300CC) Tipping",
		description:
			"Our modern water-cooled Tuk-tuk is designed for performance and reliability, featuring an 18-liter fuel tank that provides an extended driving range between refuels. For enhanced safety, it includes a stability bar that minimizes shifting or sliding during operation, along with a high-capacity carriage for efficient cargo transport. A secondary air filter is integrated to boost engine efficiency and reduce emissions. Additional features include an extra seat, toolbox, Bluetooth connectivity, speedometer, fuel sensor, metallic windscreen,reverse gear and LED Headlight making it a versatile and dependable choice for both commercial and personal use.",
		image: "/assets/tipping12.jpg",

		highlights: [
			"Economical 300cc engine",
			"Fuel efficiency up to 38km/l",
			"Comfort seating for 3 passengers",
			"Stereo radio system",
			"Ideal for urban and rural transport",
		],
		specs: {
			engine_capacity: "300cc",
			fuel_type: "Petrol",
			transmission: "Manual",
			seating_capacity: "3 + Driver",
			weight: "350kg",
			carriage_capacity: "2 Tonne",
			top_speed: "65 km/h",
			fuel_tank_capacity: "18L",
			warranty_period: "6 months",
		},
		availability: "In Stock",
		warranty: "6 month Manufacturer Warranty",
		financingOptions: "Flexible payment plans available",
	},
	{
		id: 6,
		name: "Water Cooled(300CC) Cabin",
		description:
			"Our modern water-cooled Tuk-tuk is designed for performance and reliability, featuring an 18-liter fuel tank that provides an extended driving range between refuels. For enhanced safety, it includes a stability bar that minimizes shifting or sliding during operation, a front cabin for weather resistance, along with a high-capacity carriage for efficient cargo transport. A secondary air filter is integrated to boost engine efficiency and reduce emissions. Additional features include an extra seat, toolbox, Bluetooth connectivity, Digital speedometer, fuel sensor, metallic windscreen,reverse gear and LED Headlight making it a versatile and dependable choice for both commercial and personal use.",
		image: "/image1.jpg",

		highlights: [
			"Economical 300cc engine",
			"Fuel efficiency up to 38km/l",
			"Comfort seating for 3 passengers",
			"Stereo radio system",
			"Front Cabin",
			"Ideal for urban and rural transport",
		],
		specs: {
			engine_capacity: "300cc",
			fuel_type: "Petrol",
			transmission: "Manual",
			seating_capacity: "3 + Driver",
			weight: "550kg",
			carriage_capacity: "2 Tonne",
			top_speed: "65 km/h",
			fuel_tank_capacity: "18L",
			warranty_period: "6 months",
		},
		availability: "In Stock",
		warranty: "6 month Manufacturer Warranty",
		financingOptions: "Flexible payment plans available",
	},
];

export const features = [
	{
		title: "Quality Parts",
		description: "Genuine spare parts for all models with warranty coverage.",
		icon: <FaCog className="w-12 h-12 text-red-900" />,
	},
	{
		title: "Expert Service",
		description: "Professional maintenance by certified technicians.",
		icon: <FaTools className="w-12 h-12 text-red-900" />,
	},
	{
		title: "Customization",
		description: "Personalize your vehicle with our custom upgrade options.",
		icon: <FaPaintBrush className="w-12 h-12 text-red-900" />,
	},
];

export const navLinks = [
	{ name: "Home", href: "/" },
	{ name: "Product Gallery", href: "/gallery" },
	{ name: "About Us", href: "/about" },
	{ name: "Contact Us", href: "/contact" },
	{ name: "Careers", href: "/careers" },
];

export const frequentlyAsked = [
	{
		question: "Do you offer test drives?",
		answer:
			"Yes, we encourage customers to test drive our vehicles before making a purchase. Please contact us to schedule an appointment.",
	},
	{
		question: "What warranty do your vehicles come with?",
		answer:
			"All our new vehicles come with a 2-year manufacturer warranty covering parts and labor. Extended warranty options are also available.",
	},
	{
		question: "Do you ship spare parts internationally?",
		answer:
			"Yes, we ship genuine spare parts to most countries worldwide. Shipping costs and delivery times vary by location.",
	},
	{
		question: "Can I customize my vehicle?",
		answer:
			"Absolutely! We offer a range of customization options for all our models. Speak with our sales team to discuss your specific requirements.",
	},
];

export const socialLinks = [
	{
		icon: <FaTiktok />,
		name: "Tik Tok",
		url: "https://www.tiktok.com/@kainiuinvestmentsug",
	},
	{ icon: <FaTwitter />, name: "Twitter", url: "#" },
	{ icon: <FaInstagram />, name: "Instagram", url: "#" },
	{ icon: <FaYoutube />, name: "YouTube", url: "#" },
];

export const contactInfo = [
	{
		icon: <FaPhoneAlt className="w-6 h-6 text-red-600" />,
		title: "Phone",
		details: ["+256 744 688 477"],
		action: "tel:+256 744 688 477",
		actionText: "Call Us",
	},
	{
		icon: <FaEnvelope className="w-6 h-6 text-red-600" />,
		title: "Email",
		details: ["kainiuinvestments@gmail.com"],
		action: "mailto:kainiuinvestments@gmail.com",
		actionText: "Email Us",
	},
	{
		icon: <FaMapMarkerAlt className="w-6 h-6 text-red-600" />,
		title: "Location",
		details: ["Ndeeba", "Kampala, Uganda"],
		action: "#map",
		actionText: "Get Directions",
	},
	{
		icon: <FaClock className="w-6 h-6 text-red-600" />,
		title: "Business Hours",
		details: ["Mon-Fri: 8AM - 5PM", "Sat: 8AM - 1PM", "Sun: Closed"],
		action: null,
		actionText: null,
	},
];

export const jobOpenings = [
	{
		id: 1,
		title: "Mechanic",
		department: "Engineering & Maintenance",
		location: "Kampala, Uganda",
		type: "Full-time",
		experience: "2+ years",
		posted: "Just posted",
		description:
			"Kainiu is looking for a skilled and experienced Mechanic to service, diagnose, and repair motorcycles and tricycles (tuktuks), ensuring optimal performance and customer satisfaction.",
		responsibilities: [
			"Conduct routine servicing, maintenance, and repairs on tricycles and motorcycles",
			"Diagnose mechanical and electrical faults using appropriate tools",
			"Assemble new units and conduct pre-delivery inspections",
			"Ensure all repairs meet company quality and safety standards",
			"Maintain accurate service and maintenance records",
		],
		requirements: [
			"Proven experience as a motorcycle/tricycle mechanic",
			"Ability to use diagnostic tools and repair equipment",
			"Certificate in mechanical or automotive engineering is an added advantage",
			"Attention to detail and strong problem-solving skills",
			"Ability to work under pressure and with minimal supervision",
		],
		workingHours: "Monday to Saturday, 8:00am – 5:00pm",
		applicationDeadline: "Open until filled",
		contactEmail: "careers.kai@kainiuinvestmentsltd.com",
		howToApply:
			"Click the 'Apply Now' button or email careers.kai@kainiuinvestmentsltd.com with your Cover Letter, CV, and Academic Documents attached.",
	},
	{
		id: 2,
		title: "Warehouse Manager",
		department: "Logistics",
		location: "Kampala, Uganda",
		type: "Full-time",
		experience: "2-4 years",
		posted: "Just posted",
		description:
			"Kainiu is seeking a reliable and organized Warehouse Manager to oversee operations at our storage and distribution facility. This role requires leadership, inventory expertise, and coordination of logistics activities.",
		responsibilities: [
			"Supervise daily warehouse operations including stock management and dispatch",
			"Ensure accurate inventory records and stock levels",
			"Coordinate loading, offloading, and distribution of products",
			"Enforce safety, cleanliness, and security protocols in the warehouse",
			"Generate regular reports on inventory, orders, and supplies",
		],
		requirements: [
			"Experience in warehouse or logistics management",
			"Excellent organizational and leadership skills",
			"Familiarity with inventory systems (manual or digital)",
			"Certificate or diploma in logistics, supply chain, or related field is an advantage",
			"Strong communication and record-keeping skills",
		],
		workingHours: "Monday to Saturday, 8:00am – 5:00pm",
		applicationDeadline: "Open until filled",
		contactEmail: "careers.kai@kainiuinvestmentsltd.com",
		howToApply:
			"Click the 'Apply Now' button or send your Cover Letter, CV, and Academic Documents to careers.kai@kainiuinvestmentsltd.com.",
	},
	{
		id: 3,
		title: "Sales Representative",
		department: "Marketing & Sales",
		location: "Kampala, Uganda",
		type: "Full-time",
		experience: "1-3 years",
		posted: "Just posted",
		description:
			"Kainiu is looking for vibrant and goal-oriented Sales Representatives to promote and sell our motorcycles and tricycles. The ideal candidates will build strong customer relationships, close deals, and help grow our client base.",
		responsibilities: [
			"Identify and pursue new sales opportunities",
			"Promote and sell Kainiu products through in-person and online channels",
			"Meet and exceed monthly sales targets",
			"Maintain strong relationships with new and existing clients",
			"Prepare daily sales reports and customer feedback summaries",
		],
		requirements: [
			"Experience in sales or marketing is an added advantage",
			"Strong communication, negotiation, and interpersonal skills",
			"Fluency in English and at least one local language",
			"Self-driven and able to work independently or as part of a team",
			"Ability to manage time effectively and prioritize tasks",
		],
		workingHours: "Monday to Saturday, 8:00am – 5:00pm",
		applicationDeadline: "Open until filled",
		contactEmail: "careers.kai@kainiuinvestmentsltd.com",
		howToApply:
			"To apply, click the 'Apply Now' button or send your Cover Letter, CV, and Academic Documents to careers.kai@kainiuinvestmentsltd.com via email.",
	},

	{
		title: "Administrative Assistant",
		department: "Administration",
		location: "Kampala, Uganda",
		type: "Full-time",
		experience: "1-3 years",
		workingHours: "8:30 AM - 5:30 PM, Monday to Saturday",
		applicationDeadline: "August 20, 2025",
		description:
			"The Administrative Assistant will support office operations by performing a variety of administrative and clerical tasks to ensure efficient day-to-day operations at Kainiu.",
		responsibilities: [
			"Provide general support to visitors and staff",
			"Assist in the preparation of regularly scheduled reports",
			"Order office supplies and research new deals and suppliers",
			"Ensure smooth internal communication and coordination across departments",
		],
		requirements: [
			"Proven experience as an Administrative Assistant or Office Admin Assistant",
			"Proficiency in MS Office (Word, Excel, Outlook)",
			"Excellent time management skills and ability to prioritize work",
			"Attention to detail and problem-solving skills",
			"Strong written and verbal communication skills",
			"Diploma or degree in Business Administration or a related field is an added advantage",
		],
		contactEmail: "careers.kai@kainiuinvestmentsltd.com",
		howToApply:
			"Click the 'Apply Now' button or send your Cover Letter, CV, and academic documents to careers.kai@kainiuinvestmentsltd.com using your preferred email application.",
	},

	{
		id: 3,
		title: "Marketing Officer",
		department: "Marketing",
		location: "Kampala, Uganda",
		type: "Full-time",
		experience: "1-3 years",
		posted: "Just posted",
		description:
			"Kainiu is seeking a creative and results-driven Marketing Officer to support our brand visibility, customer engagement, and campaign execution. The ideal candidate will help develop and implement marketing strategies that drive awareness and sales for our tricycles and motorcycles.",
		responsibilities: [
			"Assist in planning and executing digital and offline marketing campaigns",
			"Create engaging content for social media, website, and email newsletters",
			"Conduct market research and analyze consumer behavior trends",
			"Coordinate promotional events and activations in target areas",
			"Monitor and report on the effectiveness of marketing activities",
		],
		requirements: [
			"Experience in marketing, communications, or related field",
			"Proficiency in social media management and digital marketing tools",
			"Excellent writing, communication, and organizational skills",
			"Fluency in English and at least one local language",
			"Creative mindset with attention to detail and brand consistency",
		],
		workingHours: "Monday to Saturday, 8:00am – 5:00pm",
		applicationDeadline: "Open until filled",
		contactEmail: "careers.kai@kainiuinvestmentsltd.com",
		howToApply:
			"To apply, click the 'Apply Now' button or send your Cover Letter, CV, and Academic Documents to careers.kai@kainiuinvestmentsltd.com via email.",
	},
];

export const companyValues = [
	{
		icon: <TrendingUp className="w-10 h-10 text-red-900" />,
		title: "Excellence",
		description:
			"We strive for excellence in everything we do, delivering exceptional results for our clients.",
	},
	{
		icon: <Users className="w-10 h-10 text-red-900" />,
		title: "Collaboration",
		description:
			"We believe in the power of teamwork and foster a collaborative environment.",
	},
	{
		icon: <Award className="w-10 h-10 text-red-900" />,
		title: "Integrity",
		description:
			"We maintain the highest standards of integrity and transparency in all our dealings.",
	},
	{
		icon: <Heart className="w-10 h-10 text-red-900" />,
		title: "Impact",
		description:
			"We're committed to making a positive impact on our clients' lives and communities.",
	},
];

export const benefits = [
	"Competitive salary and performance bonuses",
	"Comprehensive health insurance",
	"Professional development opportunities",
	"Flexible working arrangements",
	"Retirement savings plan",
	"Annual leave and sick leave",
	"Team building activities",
	"Modern office environment",
];
