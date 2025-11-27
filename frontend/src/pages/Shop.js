import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter } from 'lucide-react';
import { products, grades, subjects } from '../mock';
import ProductCard from '../components/ProductCard';

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedGrade, setSelectedGrade] = useState(searchParams.get('grade') || 'all');
  const [selectedSubject, setSelectedSubject] = useState(searchParams.get('subject') || 'all');
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const gradeMatch = selectedGrade === 'all' || product.grade === selectedGrade;
      const subjectMatch = selectedSubject === 'all' || product.subject === selectedSubject;
      return gradeMatch && subjectMatch;
    });
  }, [selectedGrade, selectedSubject]);

  const handleGradeChange = (grade) => {
    setSelectedGrade(grade);
    if (grade !== 'all') {
      searchParams.set('grade', grade);
    } else {
      searchParams.delete('grade');
    }
    setSearchParams(searchParams);
  };

  const handleSubjectChange = (subject) => {
    setSelectedSubject(subject);
    if (subject !== 'all') {
      searchParams.set('subject', subject);
    } else {
      searchParams.delete('subject');
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="shop-page">
      <div className="container">
        {/* Page Header */}
        <div className="page-header">
          <h1 className="hero-medium">Explore Our Collection</h1>
          <p className="body-large">
            Discover premium educational workbooks designed for every learning level
          </p>
        </div>

        {/* Mobile Filter Toggle */}
        <button
          className="mobile-filter-toggle"
          onClick={() => setShowFilters(!showFilters)}
        >
          <Filter size={16} />
          Filter Books
        </button>

        <div className="shop-layout">
          {/* Filters Sidebar */}
          <aside className={`shop-filters ${showFilters ? 'show' : ''}`}>
            <div className="filter-section">
              <h3 className="heading-3">Grade Level</h3>
              <div className="filter-options">
                <label className="filter-option">
                  <input
                    type="radio"
                    name="grade"
                    checked={selectedGrade === 'all'}
                    onChange={() => handleGradeChange('all')}
                  />
                  <span>All Grades</span>
                </label>
                {grades.map(grade => (
                  <label key={grade.id} className="filter-option">
                    <input
                      type="radio"
                      name="grade"
                      checked={selectedGrade === grade.id}
                      onChange={() => handleGradeChange(grade.id)}
                    />
                    <span>{grade.name}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="filter-section">
              <h3 className="heading-3">Subject</h3>
              <div className="filter-options">
                <label className="filter-option">
                  <input
                    type="radio"
                    name="subject"
                    checked={selectedSubject === 'all'}
                    onChange={() => handleSubjectChange('all')}
                  />
                  <span>All Subjects</span>
                </label>
                {subjects.map(subject => (
                  <label key={subject.id} className="filter-option">
                    <input
                      type="radio"
                      name="subject"
                      checked={selectedSubject === subject.id}
                      onChange={() => handleSubjectChange(subject.id)}
                    />
                    <span>{subject.name}</span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="shop-content">
            <div className="shop-results-header">
              <p className="body-regular">
                Showing <strong>{filteredProducts.length}</strong> {filteredProducts.length === 1 ? 'book' : 'books'}
              </p>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid-product-showcase">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <p className="body-large">No books found matching your filters.</p>
                <button
                  className="btn-secondary"
                  onClick={() => {
                    setSelectedGrade('all');
                    setSelectedSubject('all');
                    setSearchParams({});
                  }}
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
