import LoadingImage from '../../../Common/LoadingImage/LoadingImage';
import './SchildInfo.css';

//TODO: Link achter 'lees meer' aanvullen.

const SchildInfo = () => {
  return (
    <div className="info-section">
      <LoadingImage
        className="schild"
        src="/Schild1.webp"
        alt="Heimdal schild"
        width={764}
        height={1056}
        loading="eager"
      />
      <div>
        <h1>Heimdal</h1>
        <p>
          De thuisbasis voor geeky studenten aan Hogeschool Gent. Een studentenvereniging door en voor studenten, waar
          passie en interesses gedeeld en gevierd worden.
        </p>
        <a href="/over-ons"> Lees meer ...</a>
      </div>
    </div>
  );
};

export default SchildInfo;
