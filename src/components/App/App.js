import React, { useState, useEffect } from "react";
import styles from "./App.module.css";

import BusinessList from "../BusinessList/BusinessList";
import SearchBar from "../SearchBar/SearchBar";
import Yelp from "../../utils/Yelp";

const App = () => {
    const [businesses, setBusinesses] = useState([]);
    const [term, setTerm] = useState("korean");
    const [location, setLocation] = useState("New York");
    const [sortBy, setSortBy] = useState("best_match");

    const apiKey =
        "v1Y6yPL37IWetJ_xmXqw7HdlLKdq1DvxbtlcRAlKQZQPUmpBOXymTgZSOB6EaR_S8pN_s-LKbbrPcelU8hRHN4xnMHHO-qnvCnzRKLtsUJMDCfgGoQjz7oGUPuhIZHYx";

    useEffect(() => {
        fetch(
            `https://cors-anywhere.herokuapp.com/https://api.yelp.com/v3/businesses/search?term=${term}&location=${location}&sort_by=${sortBy}`,
            {
                headers: {
                    Authorization: `Bearer ${apiKey}`,
                },
            }
        )
            .then((response) => {
                return response.json();
            })
            .then((jsonResponse) => {
                if (jsonResponse.businesses) {
                    setBusinesses(
                        jsonResponse.businesses.map((business) => ({
                            id: business.id,
                            imageSrc: business.image_url,
                            name: business.name,
                            address: business.location.address1,
                            city: business.location.city,
                            state: business.location.state,
                            zipCode: business.location.zip_code,
                            category: business.categories[0].title,
                            rating: business.rating,
                            reviewCount: business.review_count,
                        }))
                    );
                }
            });
    }, [term, location, sortBy]);

    const searchYelp = async (term, location, sortBy) => {
        const businesses = await Yelp.search(term, location, sortBy);
        setBusinesses(businesses);
    };

    return (
        <div className={styles.App}>
            <h1>Finde Restaurants weltweit</h1>
            <SearchBar searchYelp={searchYelp} />
            <BusinessList businesses={businesses} />
        </div>
    );
};

export default App;
