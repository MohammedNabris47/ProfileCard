import React from "react";

const users = [
  {
    profile: "img/user1.jpg",
    name: "John",
    country: "Tokyo",
    designation: "Web Developer",
    skills: ["React", "Node", "MongoDB", "Jquery", "Express", "Js"],
    online: true,
  },
  {
    profile: "img/user2.jpg",
    name: "Henry",
    country: "Canada",
    designation: "Ethical Hacker",
    skills: ["System Hacking", "Web Hacking", "Evading Anti-Virus"],
    online: false,
  },
  {
    name: "William",
    country: "Melbourne",
    designation: "Python Developer",
    skills: ["Python", "dJango", "Flask", "OOPS", "RestFul API"],
    online: false,
    profile: "img/user3.jpg",
  },
  {
    name: "Alisa",
    country: "London",
    designation: "Programmer",
    skills: ["Java", "Python", "C", "C#", "C++", "Js"],
    online: true,
    profile: "img/user4.jpg",
  },
];
function User(props) {
  return (
    <>
      <div className="container">
        <span className={props.online ? "pro online" : "pro offline"}>
          {props.online ? "ONLINE" : "OFFLINE"}
        </span>
        <img src={props.profile} alt="img" />
        <h1>{props.name}</h1>
        <h5>{props.country}</h5>
        <p>{props.designation}</p>
        <div className="btns">
          <button className="btn primary">Message</button>
          <button className="btn outline">Following</button>
        </div>
        <div className="skills">
          <h6>Skills</h6>
          <ul>
            {props.skills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
export const UserCard = () => {
  return (
    <>
      {users.map((user, index) => (
        <User
          key={index}
          name={user.name}
          country={user.country}
          designation={user.designation}
          profile={user.profile}
          skills={user.skills}
          online={user.online}
        />
      ))}
    </>
  );
};
