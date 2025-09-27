import React from 'react';
import './App.css';

function App() {
    const [nameValue, setNameValue] = React.useState('');
    const [ageValue, setAgeValue] = React.useState(0);
    const [messageValue, setMessageValue] = React.useState('');
    const [newsletterValue, toggleNewsletterValue] = React.useState(false);

    function handleSubmit(e) {
        e.preventDefault();
        console.log(nameValue, ageValue, messageValue, newsletterValue);
    }

    return (
        <div>
            Maak hier jouw formulier!
            <form className="form" onSubmit={handleSubmit}>
                <fieldset className="name-and-age">
                    <strong>Gegevens</strong>
                    <label className="name" htmlFor="name">
                        Name
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={nameValue}
                            onChange={(e) => setNameValue(e.target.value)}/>
                    </label>
                    <label className="age" htmlFor="age">
                        Age
                        <input
                            type="number"
                            id="number"
                            name="age"
                            placeholder="0"
                            value={ageValue}
                            onChange={(e) => setAgeValue(e.target.value)}/>
                    </label>
                </fieldset>
                <fieldset className="comments-and-newsletter">
                    <strong>Jouw Review</strong>
                    <label className="opmerkingen" htmlFor="comments">
                        Opmerkingen:
                        <textarea
                            id="comments"
                            name="comments"
                            rows="3"
                            placeholder="Wat vond je van het recept?"
                            value={messageValue}
                            onChange={(e) => setMessageValue(e.target.value)}>
                    </textarea>
                    </label>
                    <label className="newsletter" htmlFor="newsletter">
                        <input
                            type="checkbox"
                            id="newsletter"
                            name="newsletter"
                            checked={newsletterValue}
                            onChange={() => toggleNewsletterValue(!newsletterValue)}/>
                        Ik schrijf me in voor de nieuwsbrief
                    </label>
                    <button className="button" type="submit">
                        Versturen
                    </button>
                </fieldset>
            </form>
        </div>
    )
        ;
}

export default App;
