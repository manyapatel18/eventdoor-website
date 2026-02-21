// Image imports
import image1 from "../assets/image1.png";
import hero1 from "../assets/hero1.jpg";
import CircularGallery from "./CircularGallery";

const Welcome = () => {
    return (
        <div id="home" className="welcome-container">
            <CircularGallery
                bend={1}
                textColor="#ffffff"
                borderRadius={0.15}
                scrollSpeed={1.25}
            />
        </div>
    );
};

export default Welcome;
