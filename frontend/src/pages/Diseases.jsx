
import { useMemo, useState } from 'react'

import {
  Search,
  Leaf,
  Bug,
  ShieldCheck,
  Sprout,
  CircleCheck,
  Microscope,
} from 'lucide-react'

const diseases = [
  {
    name: 'Bacterial Spot',
    category: 'Bacterial',
    description: 'A bacterial disease that affects tomato leaves, stems, and fruits, especially in warm and wet conditions.',
    symptoms: [
      'Small dark, water-soaked leaf spots.',
      'Yellow areas surrounding leaf lesions.',
      'Spots may merge and cause leaf damage.',
    ],
    management: 'Use disease-free seeds and transplants, avoid overhead watering, remove infected plant material, and follow recommended crop protection practices.',
  },
  {
    name: 'Early Blight',
    category: 'Fungal',
    description: 'A fungal disease caused mainly by Alternaria species. It commonly affects older leaves first.',
    symptoms: [
      'Brown circular spots with concentric rings.',
      'Yellowing around affected areas.',
      'Older leaves may dry and fall.',
    ],
    management: 'Rotate crops, remove infected leaves, improve air circulation, avoid wetting foliage, and use appropriate fungicides when recommended.',
  },
  {
    name: 'Healthy',
    category: 'Healthy',
    description: 'A healthy tomato leaf has normal green coloration and no visible symptoms of the disease classes recognized by the model.',
    symptoms: [
      'Generally uniform green coloration.',
      'No obvious disease-related spots or lesions.',
      'Normal leaf structure and appearance.',
    ],
    management: 'Maintain balanced nutrition, provide appropriate irrigation, monitor plants regularly, and practice good field hygiene.',
  },
  {
    name: 'Late Blight',
    category: 'Fungal-like',
    description: 'A destructive disease caused by Phytophthora infestans, which can spread rapidly under cool and humid conditions.',
    symptoms: [
      'Irregular dark green or brown leaf lesions.',
      'Water-soaked areas on leaves.',
      'White fungal-like growth may appear under humid conditions.',
    ],
    management: 'Use resistant varieties where available, remove infected plants, avoid prolonged leaf wetness, and seek locally recommended control measures.',
  },
  {
    name: 'Leaf Mold',
    category: 'Fungal',
    description: 'A fungal disease caused by Passalora fulva that commonly develops in humid greenhouse environments.',
    symptoms: [
      'Pale yellow patches on upper leaf surfaces.',
      'Olive-green or brown mold underneath leaves.',
      'Leaves may curl, dry, and fall.',
    ],
    management: 'Reduce humidity, improve ventilation, provide adequate plant spacing, remove infected leaves, and use resistant varieties.',
  },
  {
    name: 'Septoria Leaf Spot',
    category: 'Fungal',
    description: 'A fungal leaf disease caused by Septoria lycopersici, often beginning on lower leaves.',
    symptoms: [
      'Small circular spots with dark borders.',
      'Gray or tan centers with tiny dark specks.',
      'Severely affected leaves turn yellow and fall.',
    ],
    management: 'Remove infected leaves, rotate crops, control weeds, avoid overhead irrigation, and maintain good spacing.',
  },
  {
    name: 'Spider Mites',
    category: 'Pest',
    description: 'A pest problem caused by tiny spider mites that feed on plant cells, often during hot and dry conditions.',
    symptoms: [
      'Fine yellow or white speckling on leaves.',
      'Bronzing or drying of leaf surfaces.',
      'Fine webbing may appear on heavily infested plants.',
    ],
    management: 'Inspect the undersides of leaves, reduce plant stress, conserve beneficial predators, and use appropriate mite-control measures when necessary.',
  },
  {
    name: 'Target Spot',
    category: 'Fungal',
    description: 'A fungal disease associated with Corynespora cassiicola that affects leaves and may also affect other plant parts.',
    symptoms: [
      'Circular brown leaf lesions.',
      'Concentric rings creating a target-like appearance.',
      'Yellowing and leaf drop in severe cases.',
    ],
    management: 'Improve air circulation, avoid prolonged leaf wetness, remove infected debris, rotate crops, and use recommended disease management practices.',
  },
  {
    name: 'Tomato Mosaic Virus',
    category: 'Viral',
    description: 'A viral disease that can affect tomato growth and leaf development. It can spread through contaminated hands, tools, and plant material.',
    symptoms: [
      'Light and dark green mosaic patterns.',
      'Leaf distortion or uneven growth.',
      'Reduced plant vigor in affected plants.',
    ],
    management: 'Use certified disease-free seeds, disinfect tools, wash hands before handling plants, and remove infected plants to reduce spread.',
  },
  {
    name: 'Tomato Yellow Leaf Curl Virus',
    category: 'Viral',
    description: 'A serious viral disease transmitted primarily by whiteflies, particularly the silverleaf whitefly.',
    symptoms: [
      'Upward curling of leaf margins.',
      'Yellowing of young leaves.',
      'Stunted growth and reduced fruit production.',
    ],
    management: 'Use resistant varieties, manage whitefly populations, remove infected plants, and control weeds that may host the virus.',
  },
]

const categories = [
  'All',
  'Fungal',
  'Fungal-like',
  'Bacterial',
  'Viral',
  'Pest',
  'Healthy',
]

function Diseases() {
  const [searchTerm, setSearchTerm] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredDiseases = useMemo(() => {
    return diseases.filter((disease) => {
      const matchesSearch =
        disease.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        disease.description.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesCategory =
        activeCategory === 'All' ||
        disease.category === activeCategory

      return matchesSearch && matchesCategory
    })
  }, [searchTerm, activeCategory])

  return (
    <div className="dashboard-page diseases-page">
      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <h3>Tomato Disease Information</h3>
            <p>
              Explore symptoms, descriptions, and management
              information for all 10 classes supported by our model.
            </p>
          </div>
        </div>

        <div className="disease-overview">
          <div className="disease-overview-icon">
            <Microscope size={25} />
          </div>

          <div>
            <strong>10 Recognized Classes</strong>
            <p>
              Learn about common tomato leaf conditions and
              understand their visible symptoms.
            </p>
          </div>
        </div>

        <div className="disease-toolbar">
          <div className="disease-search">
            <Search size={19} />

            <input
              type="search"
              placeholder="Search diseases..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              aria-label="Search tomato diseases"
            />
          </div>

          <span className="disease-result-count">
            {filteredDiseases.length} of 10 classes
          </span>
        </div>

        <div className="disease-filters">
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              className={`disease-filter ${
                activeCategory === category ? 'active' : ''
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="disease-grid">
          {filteredDiseases.length > 0 ? (
            filteredDiseases.map((disease) => (
              <article className="disease-card" key={disease.name}>
                <div className="disease-card-header">
                  <div className="disease-card-icon">
                    {disease.category === 'Healthy' ? (
                      <CircleCheck size={23} />
                    ) : disease.category === 'Pest' ? (
                      <Bug size={23} />
                    ) : (
                      <Leaf size={23} />
                    )}
                  </div>

                  <span className={`disease-category ${disease.category.toLowerCase().replace(/[^a-z]+/g, '-')}`}>
                    {disease.category}
                  </span>
                </div>

                <h3>{disease.name}</h3>

                <p className="disease-description">
                  {disease.description}
                </p>

                <div className="disease-card-section">
                  <h4>
                    <Microscope size={16} />
                    Common Symptoms
                  </h4>

                  <ul>
                    {disease.symptoms.map((symptom) => (
                      <li key={symptom}>{symptom}</li>
                    ))}
                  </ul>
                </div>

                <div className="disease-management">
                  <h4>
                    <ShieldCheck size={16} />
                    Management
                  </h4>

                  <p>{disease.management}</p>
                </div>
              </article>
            ))
          ) : (
            <div className="disease-no-results">
              <Sprout size={36} />

              <h3>No matching diseases found</h3>

              <p>Try another search term or select a different category.</p>

              <button
                type="button"
                onClick={() => {
                  setSearchTerm('')
                  setActiveCategory('All')
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default Diseases
