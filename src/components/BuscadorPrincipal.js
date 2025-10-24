import React, { Component } from 'react'
import Global from '../Global'
import axios from 'axios';
import Jugadores from './Jugadores';

export default class BuscadorPrincipal extends Component 
{
    url=Global.apiJugadores;

    selectEquipo = React.createRef();
    cajaNombre = React.createRef();

    mostrarEquipos=()=>
    {
        var endPoint = "api/Equipos";
        axios.get(this.url+endPoint).then(response =>
        {
            this.setState({equipos:response.data});
        })
    }

    sacarNombreSeleccionado=(event)=>
    {
        event.preventDefault();

        var endPoint = "api/Jugadores/BuscarJugadores/"+this.cajaNombre.current.value;
        axios.get(this.url+endPoint).then(response =>
        {
            this.setState({jugadores:response.data});
        })
    }

    sacarEquipoSeleccionado=(event)=>
    {
        event.preventDefault();

        var endPoint="api/Jugadores/JugadoresEquipos/"+this.selectEquipo.current.value;
        axios.get(this.url+endPoint).then(response =>
        {
            this.setState({jugadores:response.data});
        })
    }

    componentDidMount=()=>
    {
        this.mostrarEquipos();
    }

    state=
    {
        equipos:[],
        jugadores:null
    }

    render() 
    {
        return (
        <div>
            <h1 style={{color:"blue"}}>Buscador jugadores</h1>
            <form>
                <label>Nombre de jugador:</label>
                <br/>
                <input type="text" ref={this.cajaNombre}/>
                <br/>
                <button onClick={this.sacarNombreSeleccionado}>Buscar jugadores nombre</button>
                <hr/>
                <label>Seleccione equipo:</label>
                <br/>
                <select ref={this.selectEquipo}>
                    {
                        this.state.equipos.map((equipo, index) =>
                        {
                            return(
                                <option key={index} value={equipo.idEquipo}>{equipo.nombre}</option>
                            )
                        })
                    }
                </select>
                <br/>
                <button onClick={this.sacarEquipoSeleccionado}>Buscar jugadores equipo</button>
                <hr/>
            </form>
            {
                this.state.jugadores != null &&
                <Jugadores jugadores={this.state.jugadores}/>
            }
        </div>
        )
    }
}
