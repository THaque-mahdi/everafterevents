// ============================================
// COMPLETE SCRIPT.JS - ALL FUNCTIONALITY
// ============================================

document.addEventListener('DOMContentLoaded', function() {

    // ==========================================
    // 1. MOBILE MENU TOGGLE
    // ==========================================
    const menu = document.getElementById('navbar');
    const openBtn = document.getElementById('open-menu-btn');
    const closeBtn = document.getElementById('close-menu-btn');

    if (openBtn && closeBtn && menu) {
        openBtn.addEventListener('click', function() {
            menu.classList.add('active');
            openBtn.style.display = 'none';
            closeBtn.style.display = 'inline-block';
        });

        closeBtn.addEventListener('click', function() {
            menu.classList.remove('active');
            openBtn.style.display = 'inline-block';
            closeBtn.style.display = 'none';
        });
    }

    // ==========================================
    // 2. FAQ TOGGLE
    // ==========================================
    const faqItems = document.querySelectorAll('.faq-item');
    if (faqItems.length > 0) {
        faqItems.forEach(function(item) {
            const question = item.querySelector('.faq-question');
            if (question) {
                question.addEventListener('click', function() {
                    faqItems.forEach(function(otherItem) {
                        if (otherItem !== item && otherItem.classList.contains('active')) {
                            otherItem.classList.remove('active');
                        }
                    });
                    item.classList.toggle('active');
                });
            }
        });
    }

    // ==========================================
    // 3. SMOOTH SCROLL FOR NAV LINKS
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '#!') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
                if (menu) {
                    menu.classList.remove('active');
                    if (openBtn) {
                        openBtn.style.display = 'inline-block';
                    }
                    if (closeBtn) {
                        closeBtn.style.display = 'none';
                    }
                }
            }
        });
    });

    // ==========================================
    // 4. VENUE FILTERING
    // ==========================================
    const divisionFilter = document.getElementById('filter-division');
    const typeFilter = document.getElementById('filter-type');
    const capacityFilter = document.getElementById('filter-capacity');
    const resetBtn = document.getElementById('reset-filters');
    const venueCards = document.querySelectorAll('.venue-card');
    const venueCount = document.getElementById('venue-count');

    if (divisionFilter && typeFilter && capacityFilter && resetBtn && venueCount) {

        function filterVenues() {
            const selectedDivision = divisionFilter.value;
            const selectedType = typeFilter.value;
            const selectedCapacity = capacityFilter.value;
            let visibleCount = 0;

            venueCards.forEach(function(card) {
                const cardDivision = card.dataset.division;
                const cardType = card.dataset.type;
                const cardCapacity = card.dataset.capacity;

                let show = true;

                if (selectedDivision !== 'all' && cardDivision !== selectedDivision) {
                    show = false;
                }
                if (selectedType !== 'all' && cardType !== selectedType) {
                    show = false;
                }
                if (selectedCapacity !== 'all' && cardCapacity !== selectedCapacity) {
                    show = false;
                }

                if (show) {
                    card.style.display = 'block';
                    visibleCount++;
                } else {
                    card.style.display = 'none';
                }
            });

            venueCount.textContent = visibleCount;
        }

        divisionFilter.addEventListener('change', filterVenues);
        typeFilter.addEventListener('change', filterVenues);
        capacityFilter.addEventListener('change', filterVenues);

        resetBtn.addEventListener('click', function() {
            divisionFilter.value = 'all';
            typeFilter.value = 'all';
            capacityFilter.value = 'all';
            filterVenues();
        });

        filterVenues();
    }

    // ==========================================
    // 5. E-INVITE CUSTOMIZER
    // ==========================================
    const templates = document.querySelectorAll('.template-option');
    const inviteCard = document.getElementById('invite-card');

    if (templates.length > 0 && inviteCard) {
        const templateStyles = {
            classic: {
                fontFamily: "'Playfair Display', serif",
                borderColor: '#8e44ad',
                bgColor: '#ffffff'
            },
            modern: {
                fontFamily: "'Poppins', sans-serif",
                borderColor: '#2c3e50',
                bgColor: '#ffffff'
            },
            rustic: {
                fontFamily: "'Georgia', serif",
                borderColor: '#8B7355',
                bgColor: '#faf0e6'
            },
            elegant: {
                fontFamily: "'Playfair Display', serif",
                borderColor: '#c9a84c',
                bgColor: '#fdf6f0'
            },
            minimal: {
                fontFamily: "'Helvetica', sans-serif",
                borderColor: '#333',
                bgColor: '#ffffff'
            },
            floral: {
                fontFamily: "'Playfair Display', serif",
                borderColor: '#e84393',
                bgColor: '#fff5f7'
            }
        };

        templates.forEach(function(template) {
            template.addEventListener('click', function() {
                templates.forEach(function(t) {
                    t.classList.remove('active');
                });
                this.classList.add('active');
                const style = templateStyles[this.dataset.template];
                if (style) {
                    inviteCard.style.fontFamily = style.fontFamily;
                    inviteCard.style.borderColor = style.borderColor;
                    inviteCard.style.backgroundColor = style.bgColor;
                    const bgColorInput = document.getElementById('bgColor');
                    const primaryColorInput = document.getElementById('primaryColor');
                    if (bgColorInput) bgColorInput.value = style.bgColor;
                    if (primaryColorInput) primaryColorInput.value = style.borderColor;
                    updateColors();
                }
            });
        });

        const coupleName = document.getElementById('coupleName');
        const eventTitle = document.getElementById('eventTitle');
        const subTitle = document.getElementById('subTitle');
        const eventDate = document.getElementById('eventDate');
        const eventTime = document.getElementById('eventTime');
        const eventVenue = document.getElementById('eventVenue');
        const bgColor = document.getElementById('bgColor');
        const primaryColor = document.getElementById('primaryColor');
        const additionalText = document.getElementById('additionalText');

        function updateCard() {
            const coupleNamesEl = document.getElementById('couple-names');
            if (coupleNamesEl && coupleName) {
                const names = coupleName.value;
                const parts = names.split('&');
                if (parts.length > 1) {
                    coupleNamesEl.innerHTML = parts[0].trim() + ' <span class="ampersand">&amp;</span> ' + parts[1].trim();
                } else {
                    coupleNamesEl.textContent = names;
                }
            }

            const cardTitleEl = document.getElementById('card-title');
            if (cardTitleEl && eventTitle) {
                cardTitleEl.textContent = eventTitle.value;
            }

            const subTitleEl = document.getElementById('sub-title');
            if (subTitleEl && subTitle) {
                subTitleEl.textContent = subTitle.value;
            }

            const inviteDetailsEl = document.getElementById('invite-details');
            if (inviteDetailsEl) {
                inviteDetailsEl.innerHTML = `
                    <span class="detail-item">
                        <span class="detail-label">The Date</span>
                        <span class="detail-value">${eventDate ? eventDate.value : ''}</span>
                    </span>
                    <span class="detail-item">
                        <span class="detail-label">The Time</span>
                        <span class="detail-value">${eventTime ? eventTime.value : ''}</span>
                    </span>
                    <span class="detail-item">
                        <span class="detail-label">The Venue</span>
                        <span class="detail-value">${eventVenue ? eventVenue.value : ''}</span>
                    </span>
                `;
            }

            const decorativeLine = document.getElementById('decorative-line');
            if (decorativeLine && primaryColor) {
                decorativeLine.style.background = primaryColor.value;
            }

            const extraMsgEl = document.getElementById('extra-message');
            if (extraMsgEl && additionalText) {
                if (additionalText.value) {
                    extraMsgEl.textContent = additionalText.value;
                    extraMsgEl.style.display = 'block';
                } else {
                    extraMsgEl.style.display = 'none';
                }
            }
        }

        function updateColors() {
            if (!inviteCard) return;
            const bg = bgColor ? bgColor.value : '#ffffff';
            const primary = primaryColor ? primaryColor.value : '#8e44ad';
            inviteCard.style.backgroundColor = bg;
            inviteCard.style.borderColor = primary;

            const cardHeader = document.querySelector('.card-header');
            if (cardHeader) cardHeader.style.color = primary;

            const coupleNamesEl = document.getElementById('couple-names');
            if (coupleNamesEl) coupleNamesEl.style.color = primary;

            const decorativeLine = document.getElementById('decorative-line');
            if (decorativeLine) decorativeLine.style.background = primary;

            document.querySelectorAll('.detail-label').forEach(function(el) {
                el.style.color = primary;
            });
        }

        if (coupleName) coupleName.addEventListener('input', updateCard);
        if (eventTitle) eventTitle.addEventListener('input', updateCard);
        if (subTitle) subTitle.addEventListener('input', updateCard);
        if (eventDate) eventDate.addEventListener('input', updateCard);
        if (eventTime) eventTime.addEventListener('input', updateCard);
        if (eventVenue) eventVenue.addEventListener('input', updateCard);
        if (additionalText) additionalText.addEventListener('input', updateCard);

        if (bgColor) {
            bgColor.addEventListener('input', function() {
                updateColors();
                updateCard();
            });
        }
        if (primaryColor) {
            primaryColor.addEventListener('input', function() {
                updateColors();
                updateCard();
            });
        }

        window.resetDefaults = function() {
            if (coupleName) coupleName.value = 'Sarah &amp; Raj';
            if (eventTitle) eventTitle.value = 'The Celebration';
            if (subTitle) subTitle.value = 'of Love &amp; Forever';
            if (eventDate) eventDate.value = 'Saturday, 15 June 2024';
            if (eventTime) eventTime.value = 'Half Past Six in the Evening';
            if (eventVenue) eventVenue.value = 'The Grand Palace, Sylhet';
            if (bgColor) bgColor.value = '#ffffff';
            if (primaryColor) primaryColor.value = '#8e44ad';
            if (additionalText) additionalText.value = '';

            templates.forEach(function(t) {
                t.classList.remove('active');
            });
            const classicTemplate = document.querySelector('.template-option[data-template="classic"]');
            if (classicTemplate) classicTemplate.classList.add('active');

            if (inviteCard) {
                inviteCard.style.fontFamily = "'Playfair Display', serif";
                inviteCard.style.borderColor = '#8e44ad';
                inviteCard.style.backgroundColor = '#ffffff';
            }

            updateCard();
            updateColors();
        };

        window.downloadInvite = function(format) {
            const card = document.getElementById('invite-card');
            const watermark = document.getElementById('watermark');
            const btn = event.target.closest('button');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Generating...';
            btn.disabled = true;

            if (watermark) watermark.classList.add('show');

            if (typeof html2canvas !== 'undefined') {
                html2canvas(card, {
                    scale: 2,
                    backgroundColor: card.style.backgroundColor || '#ffffff',
                    allowTaint: true,
                    useCORS: true,
                    logging: false
                }).then(function(canvas) {
                    btn.innerHTML = originalText;
                    btn.disabled = false;
                    if (watermark) watermark.classList.remove('show');

                    if (format === 'png') {
                        const link = document.createElement('a');
                        link.download = 'wedding-invitation.png';
                        link.href = canvas.toDataURL('image/png');
                        link.click();
                    } else if (format === 'pdf') {
                        const imgData = canvas.toDataURL('image/png');
                        if (typeof window.jspdf !== 'undefined') {
                            const { jsPDF } = window.jspdf;
                            const pdf = new jsPDF('p', 'mm', 'a4');
                            const pdfWidth = pdf.internal.pageSize.getWidth();
                            const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
                            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
                            pdf.save('wedding-invitation.pdf');
                        } else {
                            alert('PDF library not loaded. Please try again.');
                        }
                    }
                }).catch(function(err) {
                    console.error('Error generating image:', err);
                    btn.innerHTML = originalText;
                    btn.disabled = false;
                    if (watermark) watermark.classList.remove('show');
                    alert('Error generating invitation. Please try again.');
                });
            } else {
                btn.innerHTML = originalText;
                btn.disabled = false;
                if (watermark) watermark.classList.remove('show');
                alert('html2canvas library not loaded. Please try again.');
            }
        };

        updateCard();
        updateColors();
    }

    // ==========================================
    // 6. OTP AUTO-FOCUS
    // ==========================================
    const otpInputs = document.querySelectorAll('.otp-row input');
    if (otpInputs.length > 0) {
        otpInputs.forEach(function(input, index, arr) {
            input.addEventListener('input', function(e) {
                if (e.target.value.length === 1 && index < arr.length - 1) {
                    arr[index + 1].focus();
                }
            });
            input.addEventListener('keydown', function(e) {
                if (e.key === 'Backspace' && index > 0 && !e.target.value) {
                    arr[index - 1].focus();
                }
            });
        });
    }

    // ==========================================
    // 7. MINIMAL BOOKING PAGE JS
    // ==========================================
    const serviceChecks = document.querySelectorAll(".service-check");
    const individualServices = document.querySelectorAll(".individual-service");
    const fullPlanningCheck = document.getElementById("full-planning");
    const summaryContainer = document.getElementById("summary-services");
    const totalPriceEl = document.getElementById("total-price");
    const depositAmountEl = document.getElementById("deposit-amount");
    const bookingForm = document.getElementById("booking-form");

    if (serviceChecks.length > 0 && fullPlanningCheck) {

        const serviceNames = {
            photography: "📸 Photography",
            videography: "🎥 Videography",
            beauty: "💄 Beauty & Makeup",
            flowers: "🌸 Wedding Flowers",
            cake: "🎂 Wedding Cake",
            jewelry: "💍 Jewellery",
            "full-planning": "📋 Full Wedding Planning",
        };

        function updateSummary() {
            let total = 0;
            let selectedServices = [];
            const isFullPlanning = fullPlanningCheck.checked;

            if (isFullPlanning) {
                total = 3500;
                selectedServices.push({
                    name: "📋 Full Wedding Planning",
                    price: 3500,
                });
            } else {
                individualServices.forEach(function(check) {
                    if (check.checked) {
                        const price = parseInt(check.dataset.price);
                        const service = check.dataset.service;
                        total += price;
                        selectedServices.push({
                            name: serviceNames[service] || service,
                            price: price,
                        });
                    }
                });
            }

            let html = "";
            if (selectedServices.length === 0) {
                html = '<p style="color: #999; text-align: center; padding: 20px 0;">Select services to see your quote</p>';
            } else {
                selectedServices.forEach(function(service) {
                    html += '<div class="service-item"><span class="service-name">' + service.name + '</span><span class="service-price">$' + service.price.toLocaleString() + "</span></div>";
                });
            }

            summaryContainer.innerHTML = html;
            totalPriceEl.textContent = "$" + total.toLocaleString();
            depositAmountEl.textContent = "$" + Math.round(total * 0.3).toLocaleString();
        }

        // Full Planning toggle
        fullPlanningCheck.addEventListener("change", function() {
            if (this.checked) {
                this.closest(".service-checkbox").classList.add("selected");
                individualServices.forEach(function(check) {
                    check.checked = false;
                    check.disabled = true;
                    check.closest(".service-checkbox").classList.remove("selected");
                    check.closest(".service-checkbox").style.opacity = "0.5";
                });
            } else {
                this.closest(".service-checkbox").classList.remove("selected");
                individualServices.forEach(function(check) {
                    check.disabled = false;
                    check.closest(".service-checkbox").style.opacity = "1";
                });
            }
            updateSummary();
        });

        // Individual service toggle
        individualServices.forEach(function(check) {
            check.addEventListener("change", function() {
                if (this.checked) {
                    this.closest(".service-checkbox").classList.add("selected");
                    if (fullPlanningCheck.checked) {
                        fullPlanningCheck.checked = false;
                        fullPlanningCheck.closest(".service-checkbox").classList.remove("selected");
                        individualServices.forEach(function(service) {
                            service.disabled = false;
                            service.closest(".service-checkbox").style.opacity = "1";
                        });
                    }
                } else {
                    this.closest(".service-checkbox").classList.remove("selected");
                }
                updateSummary();
            });
        });

        // Form submission - no alerts
        if (bookingForm) {
            bookingForm.addEventListener("submit", function(e) {
                e.preventDefault();
                const total = parseInt(totalPriceEl.textContent.replace(/[$,]/g, '')) || 0;
                if (total > 0) {
                    this.querySelector('.btn-pay').innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
                    setTimeout(function() {
                        bookingForm.querySelector('.btn-pay').innerHTML = '<i class="fas fa-check-circle"></i> Booking Submitted!';
                    }, 1500);
                } else {
                    document.querySelector('.form-section-title').style.color = '#e74c3c';
                    setTimeout(function() {
                        document.querySelector('.form-section-title').style.color = '';
                    }, 2000);
                }
            });
        }

        // Initialize
        updateSummary();

        // Set initial disabled state if full planning is checked by default
        if (fullPlanningCheck.checked) {
            individualServices.forEach(function(check) {
                check.disabled = true;
                check.closest(".service-checkbox").style.opacity = "0.5";
            });
        }
    }

}); 