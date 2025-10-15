 'use client'
import React from 'react'

const Comments = () => {

    // Hyderation error 
    if(typeof window === 'undefined'){
        return(
            <div>
              efkkfef wfofoekor ekqppkeqpe noqo2qfof2 ro2jworjowr pfqpgp qegpj
              eqgpjrgj eqgjepjq ekqppkeqpe noqo2qfof2 ro2jworjowr pfqpgp qegpj
              eqgpjrgj
              ekqppkeqpe noqo2qfof2 ro2jworjowr pfqpgp qegpj
              eqgpjrgj
              ekqppkeqpe noqo2qfof2 ro2jworjowr pfqpgp qegpj
              eqgpjrgj
              ekqppkeqpe noqo2qfof2 ro2jworjowr pfqpgp qegpj
              eqgpjrgj
            </div>
        )
    }
  return (
    <div> 200 Comments</div>
  )
}

export default Comments