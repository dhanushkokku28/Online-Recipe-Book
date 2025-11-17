import RecipeCard from '../../components/RecipeCard'
import recipes from '../../recipes.json'

export const dynamic = 'force-static'

export default function Recipes(){
  return (
    <section>
      <h1>Recipes</h1>
      <p className="muted">A list of available recipes loaded from a local JSON file.</p>
      <div className="grid">
        {recipes.map(r => (
          <RecipeCard key={r.id} recipe={r} />
        ))}
      </div>
    </section>
  )
}
