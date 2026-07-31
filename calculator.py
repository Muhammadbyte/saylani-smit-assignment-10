score_input = input("Enter your marks: ")
score = float(score_input)

if score >= 90:
    grade = "A+"
elif score >= 80:
    grade = "a"    
elif score >= 60:
    grade = "b"
elif score >= 50:
    grade = "c"
elif score >= 40:
    grade = "d"    
else:
    grade = "Fail"

print(f"Your final grade is: {grade}")
