import styled from 'styled-components'
import { useEffect, useState } from 'react'

const FooterContainer = ({ className }) => {
	const [city, setCity] = useState('')
	const [temp, setTemp] = useState('')
	const [weather, setWeather] = useState('')

	useEffect(() => {
		fetch(
			'https://api.openweathermap.org/data/2.5/weather?q=gomel&units=metric&lang=ru&appid=ac01813a2804cc4a7d22697b50cc985e',
		)
			.then((resp) => resp.json())
			.then(({ name, main, weather }) => {
				setCity(name)
				setTemp(Math.round(main.temp))
				setWeather(weather[0].description)
			})
	}, [])

	return (
		<div className={className}>
			<div>
				<div>Блог веб-разработчика</div>
				<div>web.developer@dev.com</div>
			</div>
			<div>
				<div>
					{city},{' '}
					{new Date().toLocaleString('ru', { day: 'numeric', month: 'long' })}
				</div>
				<div>
					{temp} градусов, {weather}
				</div>
			</div>
		</div>
	)
}

export const Footer = styled(FooterContainer)`
	display: flex;
	justify-content: space-between;
	align-items: center;
	width: 1000px;
	height: 120px;
	padding: 20px 40px;
	box-shadow: 0px 2px 17px #000;
	background-color: #fff;
	font-weight: bold;
`
