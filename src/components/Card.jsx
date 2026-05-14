import React from 'react'
import { Bookmark } from "lucide-react";

const Card = (props) => {
  return (
    <div>
        <div className="card">
        <div className="top">
          <img
            src={props.logo}
            alt=""
          />

          <button>
            Save <Bookmark />
          </button>
        </div>

        <div className="center">
          <h1>
            {props.company} <span>{props.posted}</span>
          </h1>

          <h2>{props.role}</h2>

          <div>
            <h3>{props.tag1}</h3>
            <h4>{props.tag2}</h4>
          </div>
        </div>

        <div className="bottom">
            <div>
              
                <h5>{props.salary}</h5>
                <p>{props.location}</p>
              
            </div>
        </div>
        
      </div>
      
    </div>
  )
}

export default Card