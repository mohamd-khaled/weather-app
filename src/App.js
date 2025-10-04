import logo from './logo.svg';
import './App.css';
import {createTheme, ThemeProvider} from "@mui/material/styles"
import { useEffect, useState } from 'react';

// component from material UI
import Container from '@mui/material/Container';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import CloudIcon from '@mui/icons-material/Cloud';
import Button from '@mui/material/Button';
// axios
import axios from "axios"
import moment from 'moment';
import 'moment/min/locales';
import { withNamespaces } from 'react-i18next';
import i18n from './i18n';


const theme = createTheme({
  typography: {
    fontFamily: ["IBM"]
  }
})

let canelaxios = null;

function App({t}) {
  const [temp, setTemp] = useState({temp_c: null, description:"", max_temp: null, min_temp: null, icon:""});
  const [dateAndTime, setDateAndTime] = useState(moment().format('LLLL'));
  const [language, setLanguage] = useState('');

  function changeLanguage(){
    if(language === 'ar'){
      i18n.changeLanguage('en');
      moment.locale('en');
      setLanguage('en');
    }else{
      i18n.changeLanguage('ar');
      moment.locale('ar');
      setLanguage('ar');
    }
      setDateAndTime(moment().format('LLLL'));
      const interval = setInterval(() => {
        setDateAndTime(moment().format('LLLL'));
      }, 60000);
  }

  useEffect(() => {

      axios.get('https://api.weatherapi.com/v1/forecast.json?key=ef30455cd06f4a939e973956252909&q=Alexandria',
        {canelToken: new axios.CancelToken((c) => {canelaxios = c})}
      )
      .then(function (response) {
        // handle success
        setTemp({temp_c: response.data.current.temp_c, 
                description: response.data.current.condition.text,
                max_temp: response.data.forecast.forecastday[0].day.maxtemp_c,
                min_temp: response.data.forecast.forecastday[0].day.mintemp_c,
                icon: response.data.current.condition.icon});
      })
      .catch(function (error) {
        // handle error
        console.log(error);
      })
      .finally(function () {
        // always executed
      });

      return () => {canelaxios()}
    }, [])


  return (
    <div className="App">
      <ThemeProvider theme={theme}>
        <Container sx={{ width:"40%", height: "100vh", display: 'flex', flexDirection:"column" ,justifyContent: 'center', alignItems: 'center'}}>
          <Card sx={{ minWidth: "100%", backgroundColor: "rgb(28 52 91 / 36%)", color: "white", borderRadius: "20px", padding: "20px" }}>
            <CardContent>

              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}} dir= {language === 'ar' ? "rtl" : "ltr"} >
                  {/* city */}
                  <Typography gutterBottom variant='h2'>
                    {t("الاسكندرية")}
                  </Typography>
                  {/* time */}
                  <Typography gutterBottom variant='h5' sx={{ marginRight: "10px" }}>
                    {dateAndTime}
                  </Typography>
              </div>
              <hr />
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: "20px"}} dir= {language === 'ar' ? "rtl" : "ltr"} >
                <div style={{display: 'flex', flexDirection: 'column'}} dir= {language === 'ar' ? "rtl" : "ltr"} >
                    {/* city */}
                    <Typography gutterBottom variant='h1' style={{marginBottom: "0px"}}>
                      {temp.temp_c}&#176;C  {temp.icon ? <img src={temp.icon} alt="weather icon" /> : null}
                    </Typography>
                    {/* TODO: temp image */}
                    {/* time */}
                    <Typography gutterBottom variant='h5' sx={{ marginRight: "10px" }}>
                      {t(temp.description)}
                    </Typography>

                    <Typography gutterBottom variant='h5' sx={{ marginRight: "10px" }}>
                      {t("العظمى")} {temp.max_temp} | {t("الصغرى")} {temp.min_temp}
                    </Typography>
                    </div>
                    <CloudIcon style={{ fontSize: "200px", color: "white" }}></CloudIcon>
              </div>

            </CardContent>
          </Card>
          <Button variant="text" onClick={changeLanguage} style={{display:"flex", justifyContent:"end", width: "100%", color:"white"}} dir= {language === 'ar' ? "rtl" : "ltr"}>{language === 'ar' ? "انجليزي" : "Arabic"}</Button>
        </Container>
      </ThemeProvider>
    </div>
  );
}

export default withNamespaces()(App);

