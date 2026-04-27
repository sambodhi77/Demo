import { useParams } from "react-router-dom";

const EventCategoryPage = () => {
  const { category } = useParams();

  const eventData = {
  technical: {
    title: "Technical Events",
    description:
      "Technical events focus on innovation, problem-solving and practical skills. Students participate in coding competitions, hackathons, project exhibitions and robotics challenges.",
      
    highlights: [
      "National Level Hackathon",
      "Coding Competition",
      "Project Exhibition",
      "Robotics & AI Challenge"
    ]
  },
  cultural: {
    title: "Cultural Events",
    description:
      "Cultural events celebrate creativity and talent through dance, music, drama and art competitions. These events encourage teamwork and confidence.",
    highlights: [
      "Group Dance Competition",
      "Singing Contest",
      "Drama & Skit",
      "Fashion Show"
    ]
  },
  sports: {
    title: "Sports Events",
    description:
      "Sports events promote physical fitness, leadership and team spirit through indoor and outdoor tournaments.",
    highlights: [
      "Cricket Tournament",
      "Football Match",
      "Badminton Championship",
      "Athletics Competition"
    ]
  },
  workshop: {
    title: "Workshops & Seminars",
    description:
      "Workshops and seminars provide hands-on learning experience with industry experts.",
    highlights: [
      "AI & Machine Learning Workshop",
      "Cyber Security Seminar",
      "Resume Building Session",
      "Entrepreneurship Guidance"
    ]
  },
  food: {
    title: "Food Festival",
    description:
      "Food festival brings delicious cuisines and cooking competitions for students and staff.",
    highlights: [
      "Cooking Competition",
      "Street Food Stalls",
      "Healthy Food Awareness",
      "Dessert Contest"
    ]
  },
  "social-awareness": {
    title: "Social Awareness Programs",
    description:
      "Social events focus on community development and social responsibility.",
    highlights: [
      "Blood Donation Camp",
      "Tree Plantation Drive",
      "Cleanliness Campaign",
      "Health Awareness Camp"
    ]
  }
};
  const selectedEvent = eventData[category];

  if (!selectedEvent) {
    return <h2>Event Not Found</h2>;
  }

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>{selectedEvent.title}</h1>
      <p style={{ marginTop: "20px", fontSize: "18px" }}>
        {selectedEvent.description}
      </p>
    </div>
  );
};

export default EventCategoryPage;