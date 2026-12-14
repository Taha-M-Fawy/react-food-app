import React from 'react'
import './team.css'
import Heading from '../../common/Heading'
import { socialLinks, teamMembers } from '../../data/Data'

export default function Team() {
  return (
    <section className="team">
      <div className="scontainer">
        <Heading subtitle="Our Professionals" title="MEET OUR CHEFS" />

        <div className="content grid2">
          {teamMembers.map((member) => (
            <div className="box" key={member.id}>
              <div className="img">
                <img src={member.cover} alt={member.name} />
              </div>
              <div className="name">
                <h3>{member.name}</h3>
                <span>
                  {member.role} &bull; {member.experience}
                </span>
              </div>
              <div className="socialIcon">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${member.name} on ${social.name}`}
                  >
                    <i className={social.iconClass} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
