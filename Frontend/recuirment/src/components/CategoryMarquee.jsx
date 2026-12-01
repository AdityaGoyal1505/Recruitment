import './CategoryMarquee.css';

const CategoryMarquee = () => {
  const categories = [
    { icon: '💻', title: 'UI/UX Design' },
    { icon: '📣', title: 'Digital Marketing' },
    { icon: '💼', title: 'Business Analysis' },
    { icon: '👁️', title: 'Consulting' },
    { icon: '🧠', title: 'Human Research' },
    { icon: '🎬', title: 'Video & Animation' },
    { icon: '✍️', title: 'Copywriting' },
    { icon: '⚙️', title: 'Programming' },
    { icon: '💻', title: 'Web Dev' },
    { icon: '🧑‍💼', title: 'Recruitment' },
  ];

  return (
    <div className="marquee-container-cat">
        <div className="marquee-head-cat">
            <h1>What you can get</h1>
        </div>

        <div className="marquee-wrapper"> {/* <-- new wrapper */}
            <div className="marquee-track-cat">
            {categories.map((category, index) => (
                <div className="category-card" key={index}>
                <div className="icon-circle">{category.icon}</div>
                <p className="category-title">{category.title}</p>
                </div>
            ))}
            {categories.map((category, index) => (
                <div className="category-card" key={index + categories.length}>
                <div className="icon-circle">{category.icon}</div>
                <p className="category-title">{category.title}</p>
                </div>
            ))}
            </div>
        </div>
        </div>

  );
};

export default CategoryMarquee;
