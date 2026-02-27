import { useEffect, useState } from "react";
import styled from "styled-components";
import dayImg from "./assets/day.png";
import "./App.css";

const Container = styled.div`
  position: relative;
  width: 100%;
  max-width: 1500px;
  margin: 0 auto;
  background: fixed;
`;

const DayImg = styled.img`
  width: 1500px;
  display: block;
`;

const TextDiv = styled.div`
  position: absolute;
  top: 50px;
  left: 150px;
  color: white;

  padding: 20px;
  border-radius: 10px;
`;

const Clock = styled.div`
  display: flex;
  position: absolute;
  top: 500px;
  left: 150px;
  color: white;
  font-size: 200px;
`;

const Good = styled.div`
  display: flex;
  position: absolute;
  left: 210px;
  top: 460px;
  font-size: 20px;
  color: white;
`;

const Location = styled.div`
  display: flex;
  position: absolute;
  left: 200px;
  top: 720px;
  font-size: 24px;
  color: white;
`;

const Btn = styled.div`
  display: flex;
  position: absolute;
  top: 700px;
  left: 1200px;
  width: 146px;
  height: 56px;
`;

const Ball = styled.div`
  display: flex;
  position: absolute;
  width: 40px;
  height: 40px;
  border-radius: 100%;
  left: 85px;
  top: 8px;
  background-color: rgba(48, 48, 48, 1);
  cursor: pointer;
`;

const Box = styled.div`
  display: flex;
  position: absolute;
  top: 20px;
  left: -1200px;
  margin-top: 114px;
  width: 1500px;
  height: 400px;
  background-color: rgba(189, 189, 189, 0.75);
`;
function App() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formattedTime = time.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
    hour12: false,
  });

  const hours = time.getHours();
  const greetingText =
    hours < 12
      ? `GOOD MORNING, IT'S CURRENTLY ${formattedTime}`
      : `GOOD EVENING, IT'S CURRENTLY ${formattedTime}`;

  const [showDiv, sethowDiv] = useState(true);

  return (
    <Container>
      <DayImg src={dayImg} alt="day" />
      <TextDiv>
        <p>
          “The science of operations, as derived from mathematics more <br />
          especially, is a science of itself, and has its own abstract truth{" "}
          <br />
          and value.”
        </p>
      </TextDiv>
      <Good>
        <p>{greetingText}</p>
      </Good>
      <Clock>{formattedTime}</Clock>
      <Location>{Intl.DateTimeFormat().resolvedOptions().timeZone}</Location>

      <Btn>
        <button className="btn" onClick={() => sethowDiv(!showDiv)}>
          {showDiv ? "L E S S" : "M O R E"}
        </button>

        {showDiv && (
          <Box style={{}}>
            <div className="con">
              <div>
                <p className="p">
                  C U R R E N T <span className="t">T I M E Z O N E</span>
                </p>
              </div>
              <div className="loc">
                {" "}
                {Intl.DateTimeFormat().resolvedOptions().timeZone}
              </div>
            </div>
          </Box>
        )}
      </Btn>
    </Container>
  );
}

export default App;
