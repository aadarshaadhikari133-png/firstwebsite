/* ==========================================================================
   KRISHA GYM — Interactive Client Behavior
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Navbar
  const navbar = document.getElementById('navbar');
  const updateNavbar = () => {
    if (window.scrollY > 24) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', updateNavbar, { passive: true });
  updateNavbar();

  // 2. Mobile Navigation Drawer
  const navToggle = document.getElementById('navToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  if (navToggle && mobileDrawer) {
    navToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Weekly Class Schedule Filter
  const scheduleData = [
    { day: 'mon', time: '06:00 AM', name: 'Barbell Strength Foundations', coach: 'Coach Aarav', intensity: 'High', spots: '5 spots left' },
    { day: 'mon', time: '05:30 PM', name: 'Metcon Sweat Circuit', coach: 'Coach Priya', intensity: 'Max', spots: '3 spots left' },
    { day: 'mon', time: '07:00 PM', name: 'Hypertrophy Upper Body', coach: 'Coach Rohan', intensity: 'Medium', spots: '8 spots left' },

    { day: 'tue', time: '06:30 AM', name: 'Olympic Lifting Technique', coach: 'Coach Aarav', intensity: 'High', spots: '4 spots left' },
    { day: 'tue', time: '06:00 PM', name: 'Core & Kettlebell Flow', coach: 'Coach Priya', intensity: 'Medium', spots: '7 spots left' },
    { day: 'tue', time: '07:30 PM', name: 'Boxing Conditioning', coach: 'Coach Kabir', intensity: 'Max', spots: '2 spots left' },

    { day: 'wed', time: '06:00 AM', name: 'Lower Body Power', coach: 'Coach Rohan', intensity: 'High', spots: '6 spots left' },
    { day: 'wed', time: '05:30 PM', name: 'HIIT Engine Builder', coach: 'Coach Priya', intensity: 'Max', spots: '4 spots left' },
    { day: 'wed', time: '07:00 PM', name: 'Mobility & Recovery', coach: 'Coach Meera', intensity: 'Low', spots: '10 spots left' },

    { day: 'thu', time: '06:30 AM', name: 'Deadlift & Posterior Chain', coach: 'Coach Aarav', intensity: 'High', spots: '5 spots left' },
    { day: 'thu', time: '06:00 PM', name: 'Athletic Turf Sleds', coach: 'Coach Kabir', intensity: 'Max', spots: '6 spots left' },
    { day: 'thu', time: '07:30 PM', name: 'Push / Pull Hypertrophy', coach: 'Coach Rohan', intensity: 'Medium', spots: '9 spots left' },

    { day: 'fri', time: '06:00 AM', name: 'Full-Body Conditioning', coach: 'Coach Priya', intensity: 'High', spots: '4 spots left' },
    { day: 'fri', time: '05:30 PM', name: 'Friday Night Barbell Club', coach: 'Coach Aarav', intensity: 'High', spots: '3 spots left' },
    { day: 'fri', time: '07:00 PM', name: 'Strike & Sweat Bag Work', coach: 'Coach Kabir', intensity: 'Max', spots: '5 spots left' },

    { day: 'sat', time: '07:30 AM', name: 'Weekend Team WOD', coach: 'Coach Priya & Kabir', intensity: 'Max', spots: '6 spots left' },
    { day: 'sat', time: '09:30 AM', name: 'Strength & Squat Clinic', coach: 'Coach Aarav', intensity: 'Medium', spots: '7 spots left' },
    { day: 'sat', time: '11:00 AM', name: 'Deep Stretch & Breathwork', coach: 'Coach Meera', intensity: 'Low', spots: '12 spots left' },

    { day: 'sun', time: '08:30 AM', name: 'Active Recovery Mobility', coach: 'Coach Meera', intensity: 'Low', spots: '11 spots left' },
    { day: 'sun', time: '10:00 AM', name: 'Open Gym Coaching Floor', coach: 'All Coaches', intensity: 'Open', spots: 'Drop-in ready' },
    { day: 'sun', time: '05:00 PM', name: 'Sunday Reset Conditioning', coach: 'Coach Rohan', intensity: 'Medium', spots: '8 spots left' }
  ];

  const scheduleGrid = document.getElementById('scheduleGrid');
  const dayTabs = document.querySelectorAll('.day-tab');
  const goalSelect = document.getElementById('trialProgram');

  const renderSchedule = (dayKey) => {
    if (!scheduleGrid) return;
    const filtered = scheduleData.filter((item) => item.day === dayKey);
    scheduleGrid.innerHTML = filtered
      .map(
        (cls) => `
        <article class="class-card">
          <div class="class-top">
            <span class="class-time">${cls.time}</span>
            <span class="intensity-badge">${cls.intensity} Intensity</span>
          </div>
          <h3>${cls.name}</h3>
          <p class="class-coach">${cls.coach}</p>
          <div class="class-footer">
            <span>${cls.spots}</span>
            <button type="button" class="btn btn-outline btn-sm book-class-btn" data-class="${cls.name} (${cls.time})">
              Reserve Spot
            </button>
          </div>
        </article>
      `
      )
      .join('');

    scheduleGrid.querySelectorAll('.book-class-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const classLabel = btn.getAttribute('data-class');
        if (goalSelect) {
          const customOption = Array.from(goalSelect.options).find((o) => o.value === classLabel);
          if (!customOption) {
            const opt = new Option(classLabel, classLabel);
            goalSelect.add(opt);
          }
          goalSelect.value = classLabel;
        }
        document.getElementById('join')?.scrollIntoView({ behavior: 'smooth' });
        showToast(`Selected "${classLabel}" — complete your free pass details below.`);
      });
    });
  };

  dayTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      dayTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      renderSchedule(tab.getAttribute('data-day'));
    });
  });

  renderSchedule('mon');

  // 4. Membership Billing Toggle (Monthly vs Annual)
  const billingSwitch = document.getElementById('billingSwitch');
  const monthlyLabel = document.getElementById('monthlyLabel');
  const annualLabel = document.getElementById('annualLabel');
  const priceAmounts = document.querySelectorAll('.plan-amount');
  const pricePeriods = document.querySelectorAll('.plan-period');
  let isAnnual = false;

  if (billingSwitch) {
    billingSwitch.addEventListener('click', () => {
      isAnnual = !isAnnual;
      billingSwitch.classList.toggle('annual', isAnnual);
      billingSwitch.setAttribute('aria-checked', String(isAnnual));
      monthlyLabel.classList.toggle('active', !isAnnual);
      annualLabel.classList.toggle('active', isAnnual);

      priceAmounts.forEach((el) => {
        const monthly = Number(el.getAttribute('data-monthly'));
        const annual = Number(el.getAttribute('data-annual'));
        el.textContent = String(isAnnual ? annual : monthly);
      });

      pricePeriods.forEach((el) => {
        el.textContent = isAnnual ? '/mo (billed yearly)' : '/month';
      });
    });
  }

  // Plan Select buttons
  document.querySelectorAll('.select-plan-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const planName = btn.getAttribute('data-plan');
      if (goalSelect && planName) {
        const val = `${planName} Membership`;
        if (!Array.from(goalSelect.options).some((o) => o.value === val)) {
          goalSelect.add(new Option(val, val));
        }
        goalSelect.value = val;
      }
      document.getElementById('join')?.scrollIntoView({ behavior: 'smooth' });
      showToast(`Great choice! Lock in your ${planName} pass below.`);
    });
  });

  // 5. BMI & Daily Calorie Calculator
  const bmiForm = document.getElementById('bmiForm');
  const bmiResult = document.getElementById('bmiResult');

  if (bmiForm && bmiResult) {
    bmiForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const heightCm = parseFloat(document.getElementById('calcHeight').value);
      const weightKg = parseFloat(document.getElementById('calcWeight').value);
      const goal = document.getElementById('calcGoal').value;

      if (!heightCm || !weightKg || heightCm <= 0 || weightKg <= 0) {
        showToast('Please enter valid height and weight numbers.');
        return;
      }

      const heightM = heightCm / 100;
      const bmi = weightKg / (heightM * heightM);

      let category = 'Balanced Athletic Range';
      if (bmi < 18.5) category = 'Underweight — Lean Mass Focus';
      else if (bmi >= 25 && bmi < 30) category = 'Overweight — Recomposition Focus';
      else if (bmi >= 30) category = 'High — Fat Loss & Conditioning Focus';

      const baseCalories = Math.round(weightKg * 31);
      const targetCalories =
        goal === 'fat-loss'
          ? baseCalories - 400
          : goal === 'muscle'
          ? baseCalories + 320
          : baseCalories;

      bmiResult.innerHTML = `
        <strong>BMI: ${bmi.toFixed(1)}</strong> — ${category}<br />
        <span>Recommended daily intake: <b>~${targetCalories} kcal/day</b> with ~${Math.round(weightKg * 1.8)}g protein.</span>
      `;
      bmiResult.classList.add('visible');
    });
  }

  // 6. Free Trial Booking Form
  const trialForm = document.getElementById('trialForm');
  if (trialForm) {
    trialForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('trialName').value.trim();
      const phone = document.getElementById('trialPhone').value.trim();
      const program = document.getElementById('trialProgram').value;

      if (!name || !phone) {
        showToast('Please enter your name and phone number.');
        return;
      }

      showToast(`Welcome to Krisha Gym, ${name}! Your 7-day pass for "${program}" is reserved.`);
      trialForm.reset();
    });
  }

  // 7. FAQ Accordion
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach((other) => other.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  // Toast helper
  let toastTimer;
  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 4200);
  }
});
