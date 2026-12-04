# Weather app

## About the project

The assignment was to build a weather app based on one of two provided Figma designs. The app uses weather data from the OpenWeatherMap API and displays the current weather as well as a forecast for the upcoming days.

## My process

I started by looking at the two Figma designs and decided to go with the first design. Once I had decided which design I wanted to use, I created an OpenWeatherMap account and started by adding a function to fetch weather data from the API. I chose Stockholm as the location and first made sure that I could fetch the data correctly before continuing with the rest of the project.

I then started working on the HTML. I linked the different files together and created tables for the current weather and the forecast.

After that, I moved on to the CSS. I changed the font to Montserrat and styled the different tables and the heading. I also worked on the general layout of the page to make it match the Figma design.

Once I had the basic structure and styling in place, I started filling the page with information from the API. I began with the city name, the current temperature and the type of weather.

When I got to the sunrise and sunset times, I found it a bit challenging to understand how to convert the data into hours and minutes. The API returned the time in a format that first needed to be converted into a JavaScript Date. I managed to convert it into a date and time, but since I only wanted to display the time, and not the date, I used AI to help me locate the relevant part of the documentation.

One thing I noticed when adding the sunrise and sunset times was that the temperature moved slightly in the layout. Instead of fixing the layout immediately, I decided to leave it for later and focus on getting all the data I needed onto the page first.

I then continued with the minimum and maximum temperatures for the upcoming days. This was a little tricky since the API contained several weather forecasts for each day. I started by finding the lowest and highest temperature for each day and then used those values to create the daily forecast.

After that, I worked on displaying the correct names for the days. Rather than adding fixed weekdays to the HTML, I made them depend on the current date. This means that the forecast can display today and tomorrow, followed by the correct weekdays for the remaining days.

I also added different messages and visual changes depending on the current weather. For example, the page can react differently depending on whether the weather is sunny, cloudy or rainy. This made the app feel more dynamic instead of only displaying data from the API.

Towards the end, I went back to the design and layout. I adjusted the spacing and positioning of the different elements and started making the page responsive so that it works better on different screen sizes.

## Challenges

One of the biggest challenges was understanding the structure of the data returned by the API. It was relatively easy to fetch the data, but I had to learn how to find and use the specific information I needed.

The sunrise and sunset times were one example of this, since I had to convert the timestamp into a format that I could display. Another challenge was the forecast, where I needed to work with several temperature values in order to find the minimum and maximum temperature for each day.

I tried to solve problems step by step rather than building everything at once. I first checked that I could access the data I needed and then worked on how to display it on the page.

## If I had more time

If I had more time, I would continue improving the responsive design and test the app on more screen sizes. I would also spend more time refining the layout so that elements stay in the correct position even when the content changes.

Another improvement would be to let the user search for a city instead of having Stockholm as a fixed location. This would make the weather app more useful and allow the same API request to be used for different locations.

I would also like to improve the visual indicators for different types of weather and continue working on the overall user experience.

## View it live
Every project should be deployed somewhere. Be sure to include the link to the deployed project so that the viewer can click around and see what it's all about.
