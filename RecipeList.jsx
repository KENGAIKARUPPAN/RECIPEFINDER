// import React, { useState, useEffect } from 'react';
// import { Container, Header, Grid } from 'semantic-ui-react';
// import RecipeListItem from './RecipeListItem';
// import Loader from './layout/Loader';
// import { RECIPE_API } from '../config';

// function RecipeList(props) {
//   const [state, setState] = useState({ recipes: [], loading: false });

//   useEffect(() => {
//     getRecipes();
//     // eslint-disable-next-line
//   }, [props.query]);

//   const getRecipes = async () => {
//     try {
//       const url = `${RECIPE_API}/search?q=${props.query}`;
//       setState({ ...state, loading: true });
//       const response = await fetch(url);
//       const result = await response.json();
//       setState({ recipes: result.recipes, loading: false });
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   return (
//     <Container>
//       <Header
//         size="huge"
//         content={props.query ? `RECIPE LIST FOR: ${props.query}` : 'RECIPE LIST'}
//         className="text-cursive"
//         textAlign="center"
//       />
//       {state.loading && <Loader />}
//       <Grid doubling columns={4}>
//         {state.recipes &&
//           state.recipes.map((recipe, i) => {
//             return (
//               <Grid.Column key={i}>
//                 <RecipeListItem recipe={recipe} />
//               </Grid.Column>
//             );
//           })}
//       </Grid>
//     </Container>
//   );
// }
// export default RecipeList;

// import React, { useState, useEffect } from 'react';
// import { Container, Header, Grid } from 'semantic-ui-react';
// import RecipeListItem from './RecipeListItem';
// import Loader from './layout/Loader';
// import { RECIPE_API } from '../../../src/config';
// import'./RecipeList.css'
// function RecipeList({ query }) {
//   const [recipes, setRecipes] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   useEffect(() => {
//     fetchRecipes();
//     // eslint-disable-next-line
//   }, [query]);

//   const fetchRecipes = async () => {
//     setLoading(true);
//     setError('');
//     try {
//       const response = await fetch(`${RECIPE_API}/search?q=${query}`);
//       const result = await response.json();
//       console.log('API Response:', result); // Check structure
//       if (result.recipes) {
//         setRecipes(result.recipes);
//       } else {
//         setRecipes([]);
//         setError('No recipes found.');
//       }
//     } catch (err) {
//       console.error('API fetch error:', err);
//       setError('Failed to fetch recipes. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Container style={{ marginTop: '80px' }}>
//       <Header
//         size="huge"
//         content={query ? `Recipes for: ${query}` : 'All Recipes'}
//         className="text-cursive"
//         textAlign="center"
//       />

//       {loading && <Loader />}
//       {!loading && error && <p style={{ textAlign: 'center', color: 'red' }}>{error}</p>}
//       {!loading && recipes.length === 0 && !error && (
//         <p style={{ textAlign: 'center' }}>No recipes available.</p>
//       )}

//       <Grid doubling columns={4}>
//         {recipes.map((recipe, index) => (
//           <Grid.Column key={index}>
//             <RecipeListItem recipe={recipe} />
//           </Grid.Column>
//         ))}
//       </Grid>
//     </Container>
//   );
// }

// export default RecipeList;

// import React, { useState, useEffect } from 'react';
// import { Container, Header, Grid, Button } from 'semantic-ui-react';
// import RecipeListItem from './RecipeListItem';
// import Loader from './layout/Loader';
// import { RECIPE_API } from '../../../src/config';
// import './RecipeList.css';

// function RecipeList({ query }) {
//   const [recipes, setRecipes] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   useEffect(() => {
//     fetchRecipes();
//     // eslint-disable-next-line
//   }, [query]);

//   const fetchRecipes = async () => {
//     setLoading(true);
//     setError('');
//     try {
//       const response = await fetch(`${RECIPE_API}/search?q=${query}`);
//       const result = await response.json();
//       console.log('API Response:', result);
//       if (result.recipes) {
//         setRecipes(result.recipes);
//       } else {
//         setRecipes([]);
//         setError('No recipes found.');
//       }
//     } catch (err) {
//       console.error('API fetch error:', err);
//       setError('Failed to fetch recipes. Please try again.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleFeedbackClick = () => {
//     alert('Thank you for your feedback! (You can replace this alert with a modal or form.)');
//   };

//   return (
//     <Container className="recipe-list-container" style={{ marginTop: '80px' }}>
//       <Header
//         size="huge"
//         content={query ? `Recipes for: ${query}` : 'All Recipes'}
//         className="text-cursive"
//         textAlign="center"
//       />

//       <div className="feedback-btn-container">
//         <button className="feedback-btn" onClick={handleFeedbackClick}>
//           💬 Give Feedback
//         </button>
//       </div>

//       {loading && <Loader />}

//       {!loading && error && (
//         <p className="error-message">{error}</p>
//       )}

//       {!loading && recipes.length === 0 && !error && (
//         <p className="empty-message">No recipes available.</p>
//       )}

//       <Grid doubling stackable columns={4}>
//         {recipes.map((recipe, index) => (
//           <Grid.Column key={index}>
//             <RecipeListItem recipe={recipe} />
//           </Grid.Column>
//         ))}
//       </Grid>
//     </Container>
//   );
// }

// export default RecipeList;


import React, { useState, useEffect, useRef } from 'react';
import {
  Container,
  Header,
  Grid,
  Modal,
  TextArea,
  Form,
  Button,
  Input,
  Message,
  Icon
} from 'semantic-ui-react';
import RecipeListItem from './RecipeListItem';
import Loader from './layout/Loader';
import './RecipeList.css';

const RECIPE_API = "http://localhost:5000/api";

function RecipeList() {
  const [query, setQuery] = useState('');
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [feedbackSuccess, setFeedbackSuccess] = useState(false);

  const feedbackModalRef = useRef(null);

  useEffect(() => {
    if (query) {
      fetchRecipes(query);
    }
  }, [query]);

  const fetchRecipes = async (ingredient) => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`${RECIPE_API}/recipes?ingredients=${ingredient}`);
      const data = await response.json();

      if (Array.isArray(data) && data.length > 0) {
        setRecipes(data);
      } else {
        setRecipes([]);
        setError('No recipes found.');
      }
    } catch (error) {
      console.error("Error fetching recipes:", error);
      setError('Failed to fetch recipes. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      fetchRecipes(query);
    }
  };

  const handleIngredientClick = (ingredient) => {
    setQuery(ingredient);
  };

  const handleModalOpen = () => {
    setModalOpen(true);
    setTimeout(() => {
      feedbackModalRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleModalClose = () => {
    setModalOpen(false);
    setFeedback('');
  };

  const handleFeedbackSubmit = async () => {
    if (!feedback.trim()) return;

    try {
      const response = await fetch(`${RECIPE_API}/feedback`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: feedback })
      });

      const result = await response.json();

      if (response.ok) {
        setFeedbackSuccess(true);
        setFeedback('');
        setTimeout(() => setFeedbackSuccess(false), 3000);
        handleModalClose();
      } else {
        throw new Error(result.error || "Feedback submission failed.");
      }
    } catch (error) {
      console.error("Feedback error:", error);
      alert("Error submitting feedback. Please try again.");
    }
  };

  return (
    <Container className="recipe-container">
      <Header as="h1" textAlign="center" className="animated-header">
        🍽️ Explore Delicious Recipes
      </Header>

      <Form onSubmit={handleSearch} className="search-bar">
        <Input
          fluid
          icon="search"
          placeholder="Search for ingredients like 'chicken', 'rice'..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </Form>

      {loading && <Loader />}
      {feedbackSuccess && (
        <Message positive>
          <Message.Header>Thank you!</Message.Header>
          <p>Your feedback has been received.</p>
        </Message>
      )}
      {!loading && error && (
        <Message negative>
          <Message.Header>Error</Message.Header>
          <p>{error}</p>
        </Message>
      )}
      {!loading && !error && recipes.length === 0 && query && (
        <div className="no-results">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/3/3a/No_image_available.svg"
            alt="No results"
          />
          <p>
            No recipes found for "<strong>{query}</strong>".
          </p>
        </div>
      )}

      <Grid doubling columns={4} className="recipe-grid">
        {recipes.map((recipe, index) => (
          <Grid.Column key={index}>
            <RecipeListItem recipe={recipe} />
          </Grid.Column>
        ))}
      </Grid>

      <div className="feedback-btn-container">
        <button className="feedback-btn" onClick={handleModalOpen}>
          💬 Give Feedback
        </button>
      </div>

      <div ref={feedbackModalRef}>
        <Modal
          open={modalOpen}
          onClose={handleModalClose}
          size="small"
          dimmer="blurring"
          closeIcon
        >
          <Modal.Header>We value your feedback!</Modal.Header>
          <Modal.Content>
            <Form>
              <Form.Field
                control={TextArea}
                autoFocus
                label="Your Thoughts"
                placeholder="Tell us what you think..."
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
              />
            </Form>
          </Modal.Content>
          <Modal.Actions>
            <Button color="green" onClick={handleFeedbackSubmit}>
              <Icon name="check" /> Submit
            </Button>
            <Button color="red" onClick={handleModalClose}>
              <Icon name="cancel" /> Cancel
            </Button>
          </Modal.Actions>
        </Modal>
      </div>
    </Container>
  );
}

export default RecipeList;
