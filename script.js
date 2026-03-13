let books = [];
        let currentFilter = 'all';
        let currentBookId = null;
        let readingGoal = 0;

        function initializeApp() {
            loadData();
            updateStats();
            renderBooks();
        }

        function loadData() {
            const savedBooks = localStorage.getItem('readingTrackerBooks');
            const savedGoal = localStorage.getItem('readingGoal');
            
            if (savedBooks) {
                books = JSON.parse(savedBooks);
            }
            if (savedGoal) {
                readingGoal = parseInt(savedGoal);
            }
        }

        function saveData() {
            localStorage.setItem('readingTrackerBooks', JSON.stringify(books));
            localStorage.setItem('readingGoal', readingGoal.toString());
        }

        function updateStats() {
            const total = books.length;
            const completed = books.filter(b => b.status === 'completed').length;
            const reading = books.filter(b => b.status === 'reading').length;
            const totalPages = books.filter(b => b.status === 'completed')
                .reduce((sum, b) => sum + b.totalPages, 0);

            document.getElementById('totalBooks').textContent = total;
            document.getElementById('booksRead').textContent = completed;
            document.getElementById('currentlyReading').textContent = reading;
            document.getElementById('pagesRead').textContent = totalPages.toLocaleString();

            // Update goal progress
            if (readingGoal > 0) {
                const progress = Math.min((completed / readingGoal) * 100, 100);
                document.getElementById('goalProgress').style.width = progress + '%';
                document.getElementById('goalProgress').textContent = Math.round(progress) + '%';
                document.getElementById('goalText').textContent = 
                    `Goal: ${completed} of ${readingGoal} books (${Math.round(progress)}% complete)`;
            }
        }

        function filterBooks(filter) {
            currentFilter = filter;
            
            // Update button states
            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            event.target.classList.add('active');
            
            renderBooks();
        }

        function renderBooks() {
            const container = document.getElementById('booksContainer');
            
            let filteredBooks = books;
            if (currentFilter !== 'all') {
                filteredBooks = books.filter(b => b.status === currentFilter);
            }

            if (filteredBooks.length === 0) {
                container.innerHTML = `
                    <div class="empty-state">
                        <div class="empty-state-icon"></div>
                        <h3>No books yet</h3>
                        <p>Add your first book to start tracking your reading journey!</p>
                    </div>
                `;
                return;
            }

            container.innerHTML = `<div class="books-grid">${filteredBooks.map(book => {
                const progress = book.totalPages > 0 ? Math.round((book.currentPage / book.totalPages) * 100) : 0;
                
                return `
                    <div class="book-card ${book.status}">
                        <div class="book-header">
                            <div class="book-title">${book.title}</div>
                            <div class="book-author">by ${book.author}</div>
                        </div>
                        
                        <div class="book-meta">
                            <span class="meta-item">${book.totalPages} pages</span>
                            <span class="meta-item">${book.genre}</span>
                            ${book.dateCompleted ? `<span class="meta-item">✓ ${new Date(book.dateCompleted).toLocaleDateString()}</span>` : ''}
                        </div>

                        ${book.status === 'reading' ? `
                            <div class="book-progress">
                                <div class="progress-text">Page ${book.currentPage} of ${book.totalPages} (${progress}%)</div>
                                <div class="progress-bar-container" style="height: 20px;">
                                    <div class="progress-bar" style="width: ${progress}%; font-size: 0.85em;">${progress}%</div>
                                </div>
                            </div>
                        ` : ''}

                        <div class="book-actions">
                            ${book.status === 'wishlist' ? `
                                <button class="btn-primary" onclick="startReading(${book.id})">Start Reading</button>
                            ` : ''}
                            ${book.status === 'reading' ? `
                                <button class="btn-primary" onclick="openProgressModal(${book.id})">Update Progress</button>
                                <button class="btn-success" onclick="markComplete(${book.id})">Mark Complete</button>
                            ` : ''}
                            ${book.status === 'completed' ? `
                                <button class="btn-secondary" onclick="startReading(${book.id})">Read Again</button>
                            ` : ''}
                            <button class="btn-danger" onclick="deleteBook(${book.id})">Delete</button>
                        </div>
                    </div>
                `;
            }).join('')}</div>`;
        }

        function openAddModal() {
            document.getElementById('addBookModal').classList.add('active');
        }

        function closeAddModal() {
            document.getElementById('addBookModal').classList.remove('active');
            document.getElementById('bookForm').reset();
        }

        function addBook(event) {
            event.preventDefault();
            
            const book = {
                id: Date.now(),
                title: document.getElementById('bookTitle').value,
                author: document.getElementById('bookAuthor').value,
                totalPages: parseInt(document.getElementById('bookPages').value) || 300,
                genre: document.getElementById('bookGenre').value,
                status: document.getElementById('bookStatus').value,
                currentPage: parseInt(document.getElementById('currentPage').value) || 0,
                dateAdded: new Date().toISOString(),
                dateCompleted: null
            };

            books.push(book);
            saveData();
            updateStats();
            renderBooks();
            closeAddModal();
        }

        function startReading(id) {
            const book = books.find(b => b.id === id);
            if (book) {
                book.status = 'reading';
                book.currentPage = 0;
                saveData();
                updateStats();
                renderBooks();
            }
        }

        function openProgressModal(id) {
            currentBookId = id;
            const book = books.find(b => b.id === id);
            if (book) {
                document.getElementById('progressPage').value = book.currentPage;
                document.getElementById('progressPage').max = book.totalPages;
                document.getElementById('progressModal').classList.add('active');
            }
        }

        function closeProgressModal() {
            document.getElementById('progressModal').classList.remove('active');
            currentBookId = null;
        }

        function updateProgress(event) {
            event.preventDefault();
            
            const book = books.find(b => b.id === currentBookId);
            if (book) {
                const newPage = parseInt(document.getElementById('progressPage').value);
                book.currentPage = newPage;
                
                if (newPage >= book.totalPages) {
                    book.status = 'completed';
                    book.currentPage = book.totalPages;
                    book.dateCompleted = new Date().toISOString();
                }
                
                saveData();
                updateStats();
                renderBooks();
                closeProgressModal();
            }
        }

        function markComplete(id) {
            const book = books.find(b => b.id === id);
            if (book && confirm(`Mark "${book.title}" as completed?`)) {
                book.status = 'completed';
                book.currentPage = book.totalPages;
                book.dateCompleted = new Date().toISOString();
                saveData();
                updateStats();
                renderBooks();
            }
        }

        function deleteBook(id) {
            const book = books.find(b => b.id === id);
            if (book && confirm(`Delete "${book.title}"?`)) {
                books = books.filter(b => b.id !== id);
                saveData();
                updateStats();
                renderBooks();
            }
        }

        function openGoalModal() {
            document.getElementById('yearlyGoal').value = readingGoal || 12;
            document.getElementById('goalModal').classList.add('active');
        }

        function closeGoalModal() {
            document.getElementById('goalModal').classList.remove('active');
        }

        function setGoal(event) {
            event.preventDefault();
            readingGoal = parseInt(document.getElementById('yearlyGoal').value);
            saveData();
            updateStats();
            closeGoalModal();
        }

        // Close modals when clicking outside
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', function(e) {
                if (e.target === this) {
                    this.classList.remove('active');
                }
            });
        });

        // Initialize
        initializeApp();