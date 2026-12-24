
from selenium import webdriver
from selenium.webdriver.common.by import By
import time

# Open Chrome browser
driver = webdriver.Chrome()

driver.maximize_window()

# Open PILLPOINT website
driver.get("http://localhost:5173/")

time.sleep(2)

print("\n========== PILLPOINT TESTING ==========\n")


# TEST CASE 1: Website Title
print("TEST CASE 1: Website Title")

print("Website Title:", driver.title)

if "PILLPOINT" in driver.title.upper():
    print("PASS: Website title is correct")
else:
    print("FAIL: Website title is incorrect")


# TEST CASE 2: Website URL
print("\nTEST CASE 2: Website URL")

if driver.current_url == "http://localhost:5173/":
    print("PASS: Correct website URL")
else:
    print("FAIL: Incorrect website URL")


# TEST CASE 3: Website Loading
print("\nTEST CASE 3: Website Loading")

try:
    body = driver.find_element(By.TAG_NAME, "body")

    if body.is_displayed():
        print("PASS: Website loaded successfully")
    else:
        print("FAIL: Website is not displayed")

except:
    print("FAIL: Website loading error")


# TEST CASE 4: Login Page
print("\nTEST CASE 4: Login Page")

driver.get("http://localhost:5173/login")
time.sleep(2)

if "login" in driver.current_url.lower():
    print("PASS: Login page opened")
else:
    print("FAIL: Login page not found")


# Return to home page
driver.get("http://localhost:5173/")
time.sleep(2)


# TEST CASE 5: Page Heading
print("\nTEST CASE 5: Page Heading")

try:
    heading = driver.find_element(By.TAG_NAME, "h1")

    if heading.is_displayed():
        print("PASS: Page heading is displayed")
    else:
        print("FAIL: Page heading is not displayed")

except:
    print("FAIL: Heading not found")


# TEST CASE 6: Navigation Links
print("\nTEST CASE 6: Navigation Links")

links = driver.find_elements(By.TAG_NAME, "a")

print("Total links found:", len(links))

if len(links) > 0:
    print("PASS: Navigation links are available")

    for link in links:
        print(link.text)
else:
    print("FAIL: No links found")


# TEST CASE 7: Image Availability
print("\nTEST CASE 7: Image Availability")

images = driver.find_elements(By.TAG_NAME, "img")

if len(images) > 0:
    print("PASS: Images are available")
else:
    print("FAIL: No images found")


# TEST CASE 8: Button Availability
print("\nTEST CASE 8: Button Availability")

buttons = driver.find_elements(By.TAG_NAME, "button")

if len(buttons) > 0:
    print("PASS: Buttons are available")
else:
    print("FAIL: No buttons found")


# TEST CASE 9: Login Form
print("\nTEST CASE 9: Login Form")

driver.get("http://localhost:5173/login")
time.sleep(2)

try:
    inputs = driver.find_elements(By.TAG_NAME, "input")

    if len(inputs) > 0:
        print("PASS: Login form is available")
    else:
        print("FAIL: Login form not found")

except:
    print("FAIL: Login page not available")


# Return to home page
driver.get("http://localhost:5173/")
time.sleep(2)


# TEST CASE 10: Product Image Display
print("\nTEST CASE 10: Product Image Display")

products = driver.find_elements(By.TAG_NAME, "img")

print("Total images found:", len(products))

if len(products) > 0:
    print("PASS: Product images are displayed")
else:
    print("FAIL: Product images not found")


# TEST CASE 11: Product Display
print("\nTEST CASE 11: Product Display")

time.sleep(5)

products = driver.find_elements(By.CSS_SELECTOR, ".product-card")

print("Total products found:", len(products))

if len(products) > 0:
    print("PASS: Products are displayed")
else:
    print("FAIL: Products not found")

    print("\nAvailable classes in website:")

    elements = driver.find_elements(By.XPATH, "//*[@class]")

    for element in elements:
        print(element.get_attribute("class"))


# TEST CASE 12: Page Refresh
print("\nTEST CASE 12: Page Refresh")

driver.refresh()

if "localhost:5173" in driver.current_url:
    print("PASS: Page refreshed successfully")
else:
    print("FAIL: Page refresh failed")


# TEST CASE 13: Browser Back Button
print("\nTEST CASE 13: Browser Back Button")

driver.get("http://localhost:5173/login")

driver.back()

if driver.current_url == "http://localhost:5173/":
    print("PASS: Browser back button works")
else:
    print("FAIL: Browser back button failed")


# TEST CASE 14: Browser Forward Button
print("\nTEST CASE 14: Browser Forward Button")

driver.get("http://localhost:5173/login")

driver.back()
driver.forward()

if "login" in driver.current_url.lower():
    print("PASS: Browser forward button works")
else:
    print("FAIL: Browser forward button failed")
# TEST CASE 15: Add to Cart
print("\nTEST CASE 15: Add to Cart")

try:
    add_button = driver.find_element(
        By.XPATH,
        "//button[contains(translate(text(),'ABCDEFGHIJKLMNOPQRSTUVWXYZ','abcdefghijklmnopqrstuvwxyz'),'add to cart')]"
    )

    add_button.click()

    time.sleep(2)

    print("PASS: Add to Cart button clicked successfully")

except:
    print("FAIL: Add to Cart button not found")

# Testing completed
print("\n========== TESTING COMPLETED ==========")


driver.quit()
