-- Migration script to add element tagging functionality to CalSAWS Data Mapping Tool
-- Execute these commands in your Supabase SQL Editor

-- 1. Add element_tag column to the fields table
ALTER TABLE fields
ADD COLUMN element_tag TEXT CHECK (element_tag IN ('Required', 'Optional', 'Ignore'));

-- 2. Add comment to document the column purpose
COMMENT ON COLUMN fields.element_tag IS 'User-assigned tag to categorize data elements: Required, Optional, or Ignore';

-- 3. Create an index on element_tag for better query performance (optional but recommended)
CREATE INDEX idx_fields_element_tag ON fields(element_tag);

-- 4. Update any existing fields to have NULL element_tag (already default, but explicit)
-- This is optional since new columns default to NULL
UPDATE fields SET element_tag = NULL WHERE element_tag IS NULL;

-- 5. Verify the changes
SELECT column_name, data_type, is_nullable, column_default
FROM information_schema.columns
WHERE table_name = 'fields' AND column_name = 'element_tag';

-- 6. Test the constraint by trying to insert invalid values (should fail)
-- Uncomment the next line to test - it should return an error
-- INSERT INTO fields (field_name, element_tag, author) VALUES ('test_field', 'InvalidTag', 'test_user');

-- 7. Test valid values (should succeed)
-- Uncomment to test:
-- INSERT INTO fields (field_name, element_tag, author) VALUES ('test_field_required', 'Required', 'test_user');
-- INSERT INTO fields (field_name, element_tag, author) VALUES ('test_field_optional', 'Optional', 'test_user');
-- INSERT INTO fields (field_name, element_tag, author) VALUES ('test_field_ignore', 'Ignore', 'test_user');

-- 8. Clean up test data (uncomment if you ran the test inserts above)
-- DELETE FROM fields WHERE field_name LIKE 'test_field%';

-- 9. Grant necessary permissions (adjust based on your RLS policies)
-- This ensures the application can read and write the new column
-- You may need to update your existing RLS policies if they exist

-- Optional: View current table structure
SELECT
    column_name,
    data_type,
    is_nullable,
    column_default,
    check_constraint.check_clause
FROM information_schema.columns
LEFT JOIN information_schema.check_constraints check_constraint
    ON check_constraint.constraint_name = (
        SELECT constraint_name
        FROM information_schema.constraint_column_usage
        WHERE table_name = 'fields' AND column_name = columns.column_name
    )
WHERE columns.table_name = 'fields'
ORDER BY ordinal_position;