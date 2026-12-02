/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: '#0B0F14',          // titels, donkere kaarten, primaire tekst
        muted: '#5B6773',        // secundaire tekst
        'muted-light': '#8D9BA8',// placeholders en uitgeschakelde tekst
        lime: '#C6FF00',         // accent, knoppen, actieve tab
        'lime-dark': '#B4E600',  // rand of ingedrukte staat van lime
        'lime-tint': '#F1FFC7',  // zachte lime achtergrond (badges)
        surface: '#FFFFFF',      // kaarten
        canvas: '#F6F8FA',       // schermachtergrond
        'canvas-alt': '#EEF2F5', // vakken en invoervelden op een kaart
        line: '#E3E8ED',         // randen en scheidingslijnen
      },

      // Namen die je aan expo-font geeft moeten exact overeenkomen met de eerste waarde.
      // Voorbeeld met @expo-google-fonts: Montserrat_600SemiBold, Montserrat_700Bold, Inter_400Regular, ...
      fontFamily: {
        title: ['Montserrat_700Bold'],          // schermtitels en cijfers
        'title-semibold': ['Montserrat_600SemiBold'],
        body: ['Inter_400Regular'],
        'body-medium': ['Inter_500Medium'],
        'body-semibold': ['Inter_600SemiBold'],
        'body-bold': ['Inter_700Bold'],         // labels, knoppen, kleine koppen
        'body-black': ['Inter_900Black'],       // teamnamen en uitslagen
      },

      borderRadius: {
        chip: '8px',
        tag: '10px',      
        field: '12px',    
        button: '13px',         
        card: '18px',           
        sheet: '34px',          
      },
    },
  },
  plugins: [],
};