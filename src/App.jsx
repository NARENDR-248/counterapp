// App.js
import React from "react";
import ProfileCard from "./components/ProfileCard";
import Counter from "./components/Counter";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FormComponent from "./components/FormComponent";
import ConditionalComponent from "./components/ConditionalComponent";
import Parent from "./components/Parent";

function App() {
  const users = [
  {
    id: 1,
    name: "Narendra",
    role: "React JS Developer",
    image: "https://i.pravatar.cc/150?img=3",
    skills: ["React", "JavaScript", "Redux"],
    status: "Online",
  },
  {
    id: 2,
    name: "Rahul",
    role: "Frontend Developer",
    image: "https://i.pravatar.cc/150?img=5",
    skills: ["HTML", "CSS", "Tailwind"],
    status: "Offline",
  },
  {
    id: 3,
    name: "Sneha",
    role: "UI Developer",
    image: "https://i.pravatar.cc/150?img=6",
    skills: ["Figma", "CSS", "Bootstrap"],
    status: "Online",
  },
  {
    id: 4,
    name: "Arjun",
    role: "MERN Stack Developer",
    image: "https://i.pravatar.cc/150?img=7",
    skills: ["MongoDB", "Express", "React"],
    status: "Online",
  },
  {
    id: 5,
    name: "Priya",
    role: "Backend Developer",
    image: "https://i.pravatar.cc/150?img=8",
    skills: ["Node.js", "SQL", "API"],
    status: "Offline",
  },
  {
    id: 6,
    name: "Kiran",
    role: "Full Stack Developer",
    image: "https://i.pravatar.cc/150?img=9",
    skills: ["React", "Node.js", "MongoDB"],
    status: "Online",
  },
  {
    id: 7,
    name: "Anjali",
    role: "Software Engineer",
    image: "https://i.pravatar.cc/150?img=10",
    skills: ["Java", "Spring Boot", "MySQL"],
    status: "Offline",
  },
  {
    id: 8,
    name: "Vikram",
    role: "Python Developer",
    image: "https://i.pravatar.cc/150?img=11",
    skills: ["Python", "Django", "REST API"],
    status: "Online",
  },
  {
    id: 9,
    name: "Divya",
    role: "Frontend Engineer",
    image: "https://i.pravatar.cc/150?img=12",
    skills: ["React", "TypeScript", "Material UI"],
    status: "Offline",
  },
  {
    id: 10,
    name: "Rohit",
    role: "DevOps Engineer",
    image: "https://i.pravatar.cc/150?img=13",
    skills: ["Docker", "AWS", "Jenkins"],
    status: "Online",
  },
];

  return (
    <div className="container">
      <Header />  
     <div className="profile">
       {users.map((user) => (
        <ProfileCard
          key={user.id}
          data={user}
        />
      ))}

     </div>
    <div className="counter">
      <Counter /> 
    </div>
    <FormComponent/>
    <ConditionalComponent/>
    <Parent/>
    <Footer />
    </div>
  );
}

export default App;