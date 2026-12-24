from selenium import webdriver

driver = webdriver.Chrome()

driver.get("http://localhost:5173/")

if driver.current_url == "http://localhost:5173/":
    print("PASS: Correct website URL")
else:
    print("FAIL: Incorrect website URL")

driver.quit()