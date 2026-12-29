# Capstone-Course-Review-Program

# Course Review Report

This is a report for administration to review what course reviews have been completed or not at any given time.  Each instructor is to complete their course reviews prior to students being added into the learning management system before the quarter starts.  

## Inputs

1. Faculty Name
2. Course Number
3. Academic Term
4. Review status (complete or incomplete)
5. Faculty reply status (true or false)

### What it looks like when it runs:

1. Store the faculty course review information in a list.

2. When the program starts:
    Count the total number of reviews.
    Count how many reviews are complete.
    Count how many reviews are incomplete.

3. Display a summary showing:
    Total reviews
    Complete reviews
    Incomplete reviews
    Number of reviews currently displayed

4. Display each course review with:
    Course number
    Faculty name
    Review status

5. Allow the user to search for a course:
    Read the course number entered.
    Read the review status selected.

6. Check each review:
    IF the course number matches the search
    AND the review status matches the selected filter
        Include the review in the results.
    ELSE
        Do not include the review.

7. Display the matching reviews.

8. IF no reviews match:
    Display "No matching course reviews found."

9. When the user selects "Show All":
    Clear the course number search.
    Reset the status filter.
    Display all course reviews.

OUTPUT:
    Course Review Report
    Summary of complete and incomplete reviews
    List of matching faculty course reviews
    Message when no reviews match

END
