import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
function Players({el}) {
  return (
    <div> 
     
          <Card className='card' style={{ width: '18rem' }}>
              <Card.Img variant="top" src={el.image} />
              <Card.Body>
                  <Card.Title>{el.name}</Card.Title>
                  <Card.Text>
                    <h5>{el.profession}</h5>
                    <h6>Age: {el.age}</h6>
                     {el.bio}
                  </Card.Text>
              </Card.Body>
          </Card>
    </div>
  )
}

export default Players

