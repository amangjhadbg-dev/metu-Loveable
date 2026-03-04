fetch('data/english.json')
  .then(response => response.json())
  .then(data => {

    document.getElementById('languageName').innerText = data.language;
    document.getElementById('totalSpeakers').innerText = data.totalSpeakers;
    document.getElementById('worldPercentage').innerText = data.worldPercentage;
    document.getElementById('countryCount').innerText = data.countries.length;

    const coursesContainer = document.getElementById('courses');

    data.courses.forEach(course => {
      const card = document.createElement('div');
      card.className = 'course-card';

      card.innerHTML = `
        <div class="course-body">
          <div class="course-level">${course.level}</div>
          <div class="course-meta">
            Duration: ${course.duration}<br>
            Instructor: ${course.teacher}
          </div>
          <div class="course-price">${course.price}</div>
        </div>
      `;

      coursesContainer.appendChild(card);
    });

  })
  .catch(err => {
    console.error('Error loading language data:', err);
  });
