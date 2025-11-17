export default function RecipeCard({recipe}){
  return (
    <article className="card">
      <h3 className="recipe-title">{recipe.name}</h3>
      <p className="muted">{recipe.short}</p>
      <p style={{marginTop:12}}><strong>Cuisine:</strong> {recipe.cuisine} &nbsp; | &nbsp; <strong>Time:</strong> {recipe.time}</p>
    </article>
  )
}
