// import React from "react";
// import { Link } from "react-router-dom";
// import { Card, Button } from "semantic-ui-react";

// function RecipeListItem({ recipe }) {
//   return (
//     <Card>
//       <img src={recipe.image_url} height={170} alt="thumbnail" />
//       <Card.Content>
//         <Card.Header content={recipe.title} />
//         <Card.Description>
//           <h4 className="text-cursive txt-yellow">{recipe.publisher}</h4>
//         </Card.Description>
//       </Card.Content>
//       <Card.Content extra>
//         <Button
//           as={Link}
//           to={`/recipes/${recipe.recipe_id}`}
//           content="Details"
//           color="blue"
//           size="tiny"
//         />
//         <Button
//           as={"a"}
//           href={recipe.source_url}
//           target="_blank"
//           content="Recipe URL"
//           color="green"
//           size="tiny"
//         />
//       </Card.Content>
//     </Card>
//   );
// }
// export default RecipeListItem;
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Button, Icon, Modal } from "semantic-ui-react";
 import { motion } from "framer-motion";
import './RecipeListItem.css';

function RecipeListItem({ recipe }) {
  const [imageOpen, setImageOpen] = useState(false);

  return (
    <>
      <motion.div
        className="animated-card"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <div
          className="card-img-container"
          onClick={() => setImageOpen(true)}
          style={{ cursor: "pointer" }}
        >
          <motion.img
            src={recipe.image_url}
            alt={recipe.title}
            className="card-img"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.3 }}
          />
        </div>

        <div className="card-content">
          <h3 className="card-title">{recipe.title}</h3>
          <p className="card-meta">
            <Icon name="user outline" />
            {recipe.publisher}
          </p>
          <div className="card-buttons">
            <motion.div whileHover={{ x: 4 }}>
              <Button
                as={Link}
                to={`/recipes/${recipe.recipe_id}`}
                size="tiny"
                color="blue"
                icon
                labelPosition="left"
              >
                <Icon name="info" />
                Details
              </Button>
            </motion.div>
            <motion.div whileHover={{ x: -4 }}>
              <Button
                as="a"
                href={recipe.source_url}
                target="_blank"
                rel="noopener noreferrer"
                size="tiny"
                color="green"
                icon
                labelPosition="left"
              >
                <Icon name="external alternate" />
                View Source
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Fullscreen Image Modal */}
      <Modal
        open={imageOpen}
        onClose={() => setImageOpen(false)}
        closeIcon
        size="fullscreen"
        className="fullscreen-modal"
      >
        <Modal.Content style={{ padding: 0, background: "#000" }}>
          <img
            src={recipe.image_url}
            alt={recipe.title}
            style={{ width: "100%", height: "100%", objectFit: "contain" }}
          />
        </Modal.Content>
      </Modal>
    </>
  );
}

export default RecipeListItem;
