import React, { Component } from 'react'

export default class Jugadores extends Component 
{
    componentDidMount=()=>
    {
        this.setState({jugadores:this.props.jugadores});
    }

    componentDidUpdate=(oldProps)=>
    {
        if (oldProps.jugadores != this.props.jugadores)
        {
            this.setState({jugadores:this.props.jugadores});
        }
    }

    state = 
    {
        jugadores: []
    }
    
    render() 
    {
        return (
        <div>
            <h2 style={{color:"red"}}>Jugadores component</h2>
            <table>
                <thead>
                    <tr>
                        <th>Imagen</th>
                        <th>Nombre</th>
                        <th>Posición</th>
                        <th>País</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        this.state.jugadores.map((jugador, index)=>
                        {
                            return(
                                <tr key={index}>
                                <td><img src={jugador.imagen} style={{width:"50px", height:"50px"}}/></td>
                                <td>{jugador.nombre}</td>
                                <td>{jugador.posicion}</td>
                                <td>{jugador.pais}</td>
                            </tr>
                            )
                        })
                    }
                </tbody>
            </table>
        </div>
        )
    }
}
