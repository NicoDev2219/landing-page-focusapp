// ============================================
// FOCUS APP - LANDING PAGE JAVASCRIPT
// Desenvolvido por: Nicolas Furtado (@nicodev)
// ============================================

'use strict';

// === CONFIGURAÇÕES E CONSTANTES ===
const CONFIG = {
  loadingDuration: 250,
  
  
  
  
  
};

// === UTILITÁRIOS ===
const Utils = {
  // Selecionar elemento
  $(selector) {
    return document.querySelector(selector);
  },

  // Selecionar múltiplos elementos
  $$(selector) {
    return document.querySelectorAll(selector);
  },

  // Adicionar event listener
  on(element, event, handler) {
    if (typeof element === 'string') {
      element = this.$(element);
    }
    if (element) {
      element.addEventListener(event, handler);
    }
  },

  // Remover classe
  removeClass(element, className) {
    if (typeof element === 'string') {
      element = this.$(element);
    }
    if (element) {
      element.classList.remove(className);
    }
  },

  // Adicionar classe
  addClass(element, className) {
    if (typeof element === 'string') {
      element = this.$(element);
    }
    if (element) {
      element.classList.add(className);
    }
  },

  // Toggle classe
  toggleClass(element, className) {
    if (typeof element === 'string') {
      element = this.$(element);
    }
    if (element) {
      element.classList.toggle(className);
    }
  },

  // Debounce function
  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  // Throttle function
  throttle(func, limit) {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    }
  },

  // Random number generator
  random(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  },

  // Smooth scroll to element
  scrollTo(element, offset = 0) {
    if (typeof element === 'string') {
      element = this.$(element);
    }
    if (element) {
      const targetPosition = element.offsetTop - offset;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  }
};

// === LOADING