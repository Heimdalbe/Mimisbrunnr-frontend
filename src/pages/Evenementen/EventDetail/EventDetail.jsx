import LoadingImage from '../../../components/Common/LoadingImage/LoadingImage';
import { useEffect } from 'react';
import Markdown from 'react-markdown';
import { useLocation, useParams } from 'react-router-dom';
import PrimaryButton from '../../../components/Common/PrimaryButton/PrimaryButton';
import EventList from '../../../components/Evenementen/EventList/EventList';
import './EventDetail.css';

import useSWR from 'swr';
import { axios, getAll } from '../../../api';
import AsyncData from '../../../components/Common/AsyncData/AsyncData';
import SponsorDetails from '../../../components/Sponsors/SponsorDetails/SponsorDetails';
import EventIcon from '../../../components/Evenementen/Andere/EventIcon';
import Breadcrumbs from '../../../components/Breadcrumbs/Breadcrumbs';
import { eventAudienceLabel } from '../../../constants/eventAudiences';
import { useAuth } from '../../../contexts/AuthContext';
import formatTime from '../../../utils/formatTime';

const EventDetail = () => {
  const { id } = useParams();
  const { user, loading: authLoading } = useAuth();
  const { hash } = useLocation();
  const {
    data: event = {},
    error: eventError,
    isLoading: eventIsLoading,
  } = useSWR(authLoading ? null : [`events/pub/${id}`, user?.email, user?.roles], ([url]) => getAll(url));
  const {
    data: data = { events: [] },
    error: eventsError,
    isLoading: eventsAreLoading,
  } = useSWR('events/pub?take=4', getAll);
  var date = new Date(event.start);
  var start_time = formatTime(event.start);
  var end_time = formatTime(event.end);
  var banner = event.banner;

  useEffect(() => {
    if (!eventIsLoading && hash) {
      requestAnimationFrame(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
      });
    }
  }, [eventIsLoading, hash]);

  return (
    <>
      <div className="container-sm-tm">
        {/* TODO: Terug knop of breadcrumbs (of allebei :p) */}
        <AsyncData loading={authLoading || eventIsLoading} error={eventError}>
          <div className="background-wrapper">
            <img className="background" src="../../../../BackgroundImg.webp"></img>
          </div>
          <div className="img-card-wrapper">
            <div className="image-event">
              <LoadingImage loading="eager" className="event-img" src={banner?.url} alt={banner?.alt} />
              <EventIcon category={event.category} />
            </div>
            <div className="wrapper-info-container">
              <div className="event-name-container">
                <div className="event-name">{event.name}</div>
                {/* TODO: opslaan in backend of inschrijvingen nog openstaan of niet */}
                <div className={`event-status ${date > new Date() ? 'open' : 'closed'}`}>
                  {date > new Date() ? 'Open' : 'Gesloten'}
                </div>
              </div>
              <div className="info-card">
                <div className="icon-info">
                  <i className="fa-solid fa-user-group"></i>
                  <span>{eventAudienceLabel(event)}</span>
                </div>
                <div className="icon-info">
                  <i className="fa-solid fa-calendar-days"></i>
                  <span>{date.toLocaleDateString('en-GB')}</span>
                </div>
                <div className="icon-info">
                  <i className="fa-solid fa-clock"></i>
                  <span>
                    {start_time} - {end_time}
                  </span>
                </div>
                <div className="icon-info">
                  <i className="fa-solid fa-location-dot"></i>
                  <div className="adres-info">
                    <span>{event.location}</span>
                    {/* TODO: optie om een adres hieronder toe te voegen. Plaatsnaam vs adres */}
                    {/* <span className="location-adress">Klein Turkije 8, 9000 Gent</span> */}
                  </div>
                </div>
                {event.canAddToCalendar && (
                  <div className="icon-info">
                    <i className="fa-solid fa-link"></i>
                    <span>
                      <a href={axios.getUri({ url: `events/pub/${id}/calendar` })}>Toevoegen aan agenda</a>
                    </span>
                  </div>
                )}
                {event.entryFee && (
                  <div className="icon-info">
                    <i className="fa-solid fa-money-bill"></i>
                    <span>{event.entryFee}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div id="beschrijving" className="description-section">
            <Breadcrumbs children={[{ link: 'evenementen' }, { link: event.name, isLast: true }]} />
            <h1>Beschrijving</h1>
            <div className="event-description">
              <Markdown skipHtml disallowedElements={['img']}
                components={{ a: ({ href, children }) => href ? <a href={href}>{children}</a> : children }}>
                {event.description}
              </Markdown>
            </div>
          </div>

          {event.registrationAccessError ? (
            <div className="button-div">
              <p className="event-registration-error" role="alert">
                {event.registrationAccessError}
              </p>
              {!user && <PrimaryButton isLight={true} text="Inloggen" to="/login" />}
            </div>
          ) : (
            event.url &&
            event.url !== 'https://heimdal.be' && (
              <div className="button-div">
                <PrimaryButton isLight={true} text="Inschrijven" to={event.url} target="_blank" />
              </div>
            )
          )}
          {event.sponsors?.length > 0 && (
            <div className="sponsor-section">
              <h1>Sponsors</h1>
              <p>Met dank aan onze sponsors :</p>
              <div className="event-sponsors">
                {event.sponsors.map((sponsor) => (
                  <SponsorDetails key={sponsor.id} id={sponsor.id} name={sponsor.name} logo={sponsor.logo} />
                ))}
              </div>
            </div>
          )}
        </AsyncData>
        <h1 className="also-interesting-title">Ook interessant...</h1>
      </div>
      <AsyncData loading={eventsAreLoading} error={eventsError}>
        <div className="container-fw-mobile" style={{ paddingTop: '10px', paddingBottom: '10px' }}>
          <EventList events={data.events} limit={true} />
        </div>
        <div className="container-sm-bm">
          <div className="button-div">
            <PrimaryButton isLight={true} text={'Alle evenementen'} to={'/evenementen'} />
          </div>
        </div>
      </AsyncData>
    </>
  );
};

export default EventDetail;
