import { Link } from 'react-router-dom';
import LoadingImage from '../../Common/LoadingImage/LoadingImage';
import EventIcon from '../Andere/EventIcon';
import formatTime from '../../../utils/formatTime';
import './EventCard.css';

const EventCard = ({ id, banner, start, end, name, category, catInvisible }) => {
  const date = new Date(start);
  const day = date.getDate().toString().padStart(2, '0');
  const month = date.toLocaleString('nl-BE', { month: 'long' }).slice(0, 3);
  const start_time = formatTime(start);
  const end_time = formatTime(end);

  return (
    <Link className="event-card" to={`/evenementen/${id}`}>
      {banner?.url && <LoadingImage className="event-card-banner" src={banner.url} />}
      {!catInvisible && <EventIcon category={category} />}
      <div className="event-info">
        <div className="date">
          <p className="day">{day}</p>
          <p className="month">{month}</p>
        </div>
        <div className="line" />
        <div className="title-time">
          <h3 style={{ textTransform: 'capitalize' }}>{name}</h3>
          <p className="footnote">{`${start_time} - ${end_time}`}</p>
        </div>
      </div>
    </Link>
  );
};

export default EventCard;
